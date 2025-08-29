const express = require("express");
const router = express.Router();
const wrapAsync = require("../utills/wrapAsync");
const passport = require("passport");
const {savedRedirectUrl} = require("../utills/middleware");
const userController = require("../controllers/users");


// Render signup
router.get("/signup",userController.renderSignup);

// Register/Signup
router.post("/register",wrapAsync(userController.register));

// Render login
router.get("/login",userController.renderLogin);

// Login User
router.post("/loginUser",
    savedRedirectUrl,
    passport.authenticate("local",{failureRedirect:'/user/login',failureFlash:true}),
    wrapAsync(userController.login)
);

// Logout
router.get("/logout",userController.logout);

module.exports = router;