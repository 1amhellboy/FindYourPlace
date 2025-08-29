const User = require("../models/user");

// Render signup page
module.exports.renderSignup = (req,res)=>{
    res.render("users/signup.ejs");
}

// Register user
module.exports.register = async(req,res)=>{
    try{
    let {username,email,password} = req.body;
    const newUser = new User({email,username});
    const registeredUser = await User.register(newUser,password);
    console.log(registeredUser);
    req.login(registeredUser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","user was registered");
        res.redirect("/listings");
    })

    }catch(e){
        req.flash("error",e.message);
        res.redirect("/user/signup");
    }

}

// Render Login page
module.exports.renderLogin = (req,res)=>{
    res.render("users/login.ejs");
}

// Login User
module.exports.login = async(req,res)=>{
    req.flash("success","Weclome back to WanderLust");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

// Logout
module.exports.logout = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","logged you out!");
        res.redirect("/listings");
    })
}