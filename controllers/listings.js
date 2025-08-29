const Listing = require("../models/listing")
const {listingSchema} = require("../schema.js");

// index
module.exports.index = async(req,res)=>{
    let listings = await Listing.find({});
    res.render("listings/index.ejs",{listings});
}

// New
module.exports.new = (req,res)=>{
    res.render("listings/new.ejs");
}

// Create
module.exports.create = async(req,res,next)=>{
    let url = req.file.path;
    let filename = req.file.filename;
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url, filename};
    console.log(newListing.title);
    await newListing.save();
    req.flash("success","Successfully made a new listing!");
    res.redirect("/listings");
}

// Show
module.exports.show = async(req,res)=>{
    let {id} = req.params;
    // let listing = await Listing.findById(id).populate("reviews").populate("owner");
    let listing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
    if(!listing){
        req.flash("error","Listing not found!");
        res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
}

// Edit
module.exports.edit = async(req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing not found!");
        res.redirect("/listings");
    }
    
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload","/upload/h_300,w_600")
    res.render("listings/edit.ejs",{listing,originalImageUrl});
}

// Update
module.exports.update = async(req,res)=>{
    let {id} = req.params;

    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});
    
    if(typeof req.file != "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url,filename};
        await listing.save();
    }

    req.flash("success","Listing Updated!");
     return res.redirect(`/listings/${id}`);
}

// Delete
module.exports.delete = async (req,res)=>{
    let {id} = req.params;
    let deletedList = await Listing.findByIdAndDelete(id);
    console.log(deletedList);
    req.flash("success","Successfully deleted listing!");
    res.redirect("/listings");
}