const Review = require("../models/reviews");
const Listing = require("../models/listing");


// Create
module.exports.create = async(req,res)=>{
    let listing = await Listing.findById(req.params.id);
    if (!listing) {
        // Listing not found, throw an error or handle gracefully
        throw new ExpressError(404, "Listing not found!");
    }
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    
    await newReview.save();
    listing.reviews.push(newReview._id);

    // await newReview.save();
    await listing.save();
    req.flash("success","New Review Added");
    res.redirect(`/listings/${listing._id}`);
}

// Delete
module.exports.delete = async (req,res)=>{
    let {id, reviewId} = req.params;
    await Listing.findByIdAndUpdate(id,{$pull: {reviews : reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted!");
    res.redirect(`/listings/${id}`)
}