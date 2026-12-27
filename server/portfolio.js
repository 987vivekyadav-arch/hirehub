import mongoose from "mongoose";

const PortfolioSchema = new mongoose.Schema({

    userid: String,

    resume: String,

    projects: [String],

    certificates: [String],

    samples: [String],

    projectLinks: [
        {
            name: String,
            github: String,
            live: String
        }
    ],

    sampleLinks: [String],

    linkedin: String,
    github: String,
    instagram: String,
    facebook: String,
    telegram: String,
    twitter: String,
    youtube: String,
    website: String

});

const PortfolioModel = mongoose.model("Portfolio", PortfolioSchema);

export default PortfolioModel;