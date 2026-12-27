import mongoose from "mongoose";

const CompanySocialSchema = new mongoose.Schema({

    userid: String,
    type: String,

    // Photo
    photo: String,

    // Common post
    content: String,

    // Job Update
    updateType: String,
    jobTitle: String,
    company: String,
    location: String,
    date: String,

    // Article
    title: String,

    // Poll
    question: String,
    option1: String,
    option2: String,
    duration: String

}, {timestamps:true});


const CompanySocialModel = mongoose.model("CompanySocial", CompanySocialSchema);

export default CompanySocialModel;