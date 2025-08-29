if(process.env.NODE_ENV != "production"){
    require('dotenv').config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utills/expressError");
const session  = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const localStrategy = require("passport-local");
const listing = require("./routes/listing.js");
const review = require("./routes/review.js");
const User = require("./models/user.js");
const user = require ("./routes/user.js");
const dbUrl = process.env.ATLASDB_URL;
const MongoStore = require('connect-mongo');

app.engine("ejs",ejsMate);
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"/public")));
app.use(express.json());


// mongoose express connection
async function main(){
    await mongoose.connect(dbUrl);// database is : bnb
}
main()
.then((res)=>{ console.log("connection successful")})
.catch((err)=>{ console.log(err)});


const store = MongoStore.create({
    mongoUrl:dbUrl,
    crypto:{
        secret:process.env.SECRET,
    },
    touchAfter:24*3600,
});

store.on("error",()=>{
    console.log("ERROR in MONGO SESSION STORE",err);
});


const sessionOptions = {
    store:store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge:7 * 24 * 60 * 60 * 1000,
        httpOnly:true
    }
}



// Test route
// app.get("/",(req,res)=>{
//     res.render("hero");
// });

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})


// Listing routes
app.use("/listings",listing);


// Reviews routes
app.use("/listings/:id/reviews",review);

// User routs
app.use("/user",user);


// Default route
app.all("*",(req,res,next)=>{
    next(new ExpressError(404,"Page Not Found!"));
});
 

// Error route
app.use((err,req,res,next)=>{
    let {statusCode=500,message="Something went wrong!"}=err;
    res.status(statusCode).render("error.ejs",{err});
});



// Port
app.listen(8080,()=>{
    console.log("listning to server at 8080");
});                                                                                                     
 



