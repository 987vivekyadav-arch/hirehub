import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({


     company: String,
    industry: String,
    job: String,
    category: String,
    type: String,
    mode: String,
    experience: String,
    salary: String,
    location: String,
    description: String,
    userid: String

});

const JobModel = mongoose.model("Jobs", JobSchema);

export default JobModel;