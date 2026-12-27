import mongoose from "mongoose";

const ApplySchema = new mongoose.Schema({
    userid: String,
    jobid: String,
    status: String,
    company: String,
    industry: String,
    job: String,
    category: String,
    type: String,
    mode: String,
    experience: String,
    salary: String,
    location: String,
    description: String
});

const ApplyModel = mongoose.model("Apply", ApplySchema);

export default ApplyModel;