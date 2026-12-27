import mongoose from "mongoose"


const CompanySchema=mongoose.Schema({



   userid:String,
    company: String,
    industry: String,
    size: String,
    year: String,
    website: String,
    location: String,

    highligts: [String],

   team:[{

     name: String,
    position: String,
    email: String,

   }],
   

    cover: String,
    logo: String,
    gall: [String],


    
linkedin: String,
instagram: String,
facebook: String,
twitter: String,
youtube: String,
github: String,
telegram: String


});









 const CompanyModel=
mongoose.model("company",CompanySchema)

export default CompanyModel;