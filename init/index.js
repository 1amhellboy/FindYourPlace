// For initializing our database

const mongoose = require("mongoose");
const express = require("express");
const initData = require("./data");
const Listing = require("../models/listing");


async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/bnb");// database is : bnb
}
main()
.then((res)=>{ console.log("connection successful")})
.catch((err)=>{ console.log(err)});


// fuction that insert data from listing.js in our database bnb
const initDb = async ()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj,owner:"68ac2e1437b9526dda17864a"}));
    let result = await Listing.insertMany(initData.data);
    return result;
}

initDb().then((res)=>{console.log(res)}).catch((err)=>{console.log(err)});