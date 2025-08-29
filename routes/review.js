const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utills/wrapAsync");
const Review = require("../models/reviews");
const Listing = require("../models/listing");
const ExpressError = require("../utills/expressError");
const {validateReview, isLoggedIn} = require("../utills/middleware.js")
const reviewController = require("../controllers/reviews.js");


// Routes

// Post Route
router.post("/",isLoggedIn, validateReview, wrapAsync(reviewController.create));

// Delete Review Route
router.delete("/:reviewId",wrapAsync(reviewController.delete));

module.exports = router;