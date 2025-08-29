const express = require("express");
const router = express.Router();

const wrapAsync = require("../utills/wrapAsync");
const Listing = require("../models/listing");
const {listingSchema} = require("../schema.js");
const ExpressError = require("../utills/expressError");
const {isLoggedIn, isOwner, validateListing} = require("../utills/middleware.js");
const listingController = require("../controllers/listings.js");
const multer = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});

// Routes

// index route
router.get("/",wrapAsync(listingController.index));

// New route
router.get("/new",isLoggedIn,listingController.new);

// Create route
router.post("/",isLoggedIn,upload.single('listing[image]'),wrapAsync (listingController.create));

// Show route
router.get("/:id",wrapAsync(listingController.show));

// Edit route
router.get("/:id/edit",isLoggedIn,wrapAsync(listingController.edit));

// Update route
router.put("/:id",isLoggedIn,isOwner,upload.single('listing[image]'),validateListing,wrapAsync(listingController.update));

// Destroy route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync (listingController.delete));

module.exports = router;