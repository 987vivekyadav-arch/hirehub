import mongoose from "mongoose";

const ProfileSchema = mongoose.Schema({

    userid: String,

    // Personal Details
    name: String,
    date: String,
    email: String,
    phone: String,
    location: String,
    gender: String,

    cover: String,
    photo: String,

    // Professional Info
    job: String,
    exper: String,
    current: String,
    salary: String,
    expected: String,
    type: String,
    notice: String,
    mode: String,

    // Skills
    skills: [String],

    // Education
    degree: String,
    field: String,
    college: String,
    passingYear: String,
    grade: String,

    // Work Experience
    workexperiences: [{
        job: String,
        company: String,
        location: String,
        from: String,
        to: String,
        description: String
    }]

});

const ProfileModel = mongoose.model("profile", ProfileSchema);

export default ProfileModel;