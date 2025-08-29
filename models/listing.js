// Here we'll define schema for our listing

const mongoose = require("mongoose");
const reviews = require("./reviews.js");

// defining a schema
const listingSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true,
    },
    description : {
        type : String,
        required : true,
    },
    image : {
        url:String,
        filename:String,
    },
    price: {
        type : Number,
        required : true,
    },
    location: {
        type : String,
        required : true,
    },
    country: {
        type : String,
        required : true,
    },
    reviews:[
        {
            type : mongoose.Schema.Types.ObjectId,
            ref:"Review",
        },
    ],
    owner:{
        type : mongoose.Schema.Types.ObjectId,
        ref: "User",
    }
});

// defining a model "Listing"

// const modelName = mongoose.model("collectionName",schema);
   const Listing = mongoose.model("Listing",listingSchema);//"Listing":name of the collection, listingSchema : Schema
                                                        
module.exports = Listing;