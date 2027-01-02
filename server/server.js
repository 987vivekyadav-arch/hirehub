import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import dotenv from "dotenv"
import jwt from "jsonwebtoken"
import multer from "multer"
import path from "path"
import { fileURLToPath } from "url"
import { v2 as cloudinary } from "cloudinary"
import { CloudinaryStorage } from "multer-storage-cloudinary"
import verify from "./verify.js"

import UsersModel from "./users.js"
import CompanyModel from "./company.js"
import ProfileModel from "./profile.js"
import JobModel from "./postjob.js"
import ApplyModel from "./apply.js"

import PortfolioModel from "./portfolio.js"
import SavedModel from "./saved.js"

import CompanySocialModel from "./companysocialmedia.js"
import ConnectModel from "./connect.js"
import SendModel from "./send.js"

import NotificationModel from "./notifications.js"
import createNotification from "../src/notification.js"

import SettingModel from "./setting.js"

import LikeModel from "./like.js"
import FollowModel from "./follow.js"
import CommentModel from "./comment.js"


const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app=express()

dotenv.config()
const secret="secret"

mongoose.connect(process.env.MONGO_URI)

app.use(express.json())
app.use(cors())

// Keep old local uploads accessible
app.use("/uploads",express.static(path.join(__dirname,"uploads")))


// CLOUDINARY CONFIGURATION

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
})


// CLOUDINARY STORAGE FOR IMAGES

const imageStorage=new CloudinaryStorage({
    cloudinary:cloudinary,
    params:{
        folder:"hirehub",
        allowed_formats:["jpg","jpeg","png","webp"]
    }
})

const upload=multer({storage:imageStorage})


// CLOUDINARY STORAGE FOR PORTFOLIO FILES

const portfolioStorage=new CloudinaryStorage({
    cloudinary:cloudinary,
    params:{
        folder:"hirehub/portfolio",
        resource_type:"auto",
        allowed_formats:["jpg","jpeg","png","webp","pdf"]
    }
})

const portfolioUpload=multer({storage:portfolioStorage})


// GET ACCOUNT DETAILS

function getUserDetails(userid){

    return UsersModel.findById(userid)
    .then(function(user){

        if(!user){
            return {profile:null,company:null}
        }

        if(user.status==="employee"){

            return ProfileModel.findOne({userid:userid})
            .then(function(profile){
                return {profile:profile,company:null}
            })

        }

        if(user.status==="employer"){

            return CompanyModel.findOne({userid:userid})
            .then(function(company){
                return {profile:null,company:company}
            })

        }

        return {profile:null,company:null}

    })

}


// REGISTER

app.post("/register",function(req,res){

    UsersModel.create(req.body)
    .then(function(data){
        console.log(data)
        res.json(data)
    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// LOGIN

app.post("/login",function(req,res){

    UsersModel.findOne(req.body)
    .then(function(data){

        if(!data){
            return res.status(404).json({message:"User not found"})
        }

        const token=jwt.sign({
            userid:data._id,
            status:data.status
        },secret)

        res.json({
            token:token,
            status:data.status
        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// COMPANY PROFILE POST

app.post(
    "/companyprofile",
    verify,
    upload.fields([
        {name:"cover",maxCount:1},
        {name:"logo",maxCount:1},
        {name:"gall",maxCount:10}
    ]),
    function(req,res){

        const details=JSON.parse(req.body.companydetail)

        const update={
            ...details,
            userid:req.userid
        }

        if(req.files.cover){
            update.cover=req.files.cover[0].path
        }

        if(req.files.logo){
            update.logo=req.files.logo[0].path
        }

        if(req.files.gall){
            update.gall=req.files.gall.map(function(file){
                return file.path
            })
        }

        CompanyModel.findOneAndUpdate(
            {userid:req.userid},
            {$set:update},
            {new:true,upsert:true,runValidators:true}
        )
        .then(function(data){
            console.log(data)
            res.json(data)
        })
        .catch(function(error){
            res.status(500).json({message:error.message})
        })

    }
)


// COMPANY PROFILE GET

app.get("/companyprofile",verify,function(req,res){

    CompanyModel.findOne({userid:req.userid})
    .then(function(data){
        res.json(data || {})
    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// PROFILE POST

app.post(
    "/profile",
    verify,
    upload.fields([
        {name:"cover",maxCount:1},
        {name:"photo",maxCount:1}
    ]),
    function(req,res){

        const profileData = {

            ...req.body,

            userid:req.userid,

            skills:JSON.parse(req.body.skills || "[]"),

            workexperiences:JSON.parse(req.body.workexperiences || "[]")

        }

        if(req.files.cover){
            profileData.cover = req.files.cover[0].path
        }

        if(req.files.photo){
            profileData.photo = req.files.photo[0].path
        }

        ProfileModel.findOneAndUpdate(
            {userid:req.userid},
            {$set:profileData},
            {new:true,upsert:true}
        )
        .then(function(data){

            console.log("SAVED PROFILE:",data)
            res.json(data)

        })
        .catch(function(error){

            console.log(error)
            res.status(500).json({message:error.message})

        })

    }
)


// PROFILE GET

app.get("/profile",verify,function(req,res){

    ProfileModel.findOne({userid:req.userid})
    .then(function(data){
        console.log(data)
        res.json(data)
    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// POST JOB

app.post("/postjob",verify,function(req,res){

    CompanyModel.findOne({userid:req.userid})
    .then(function(company){

        if(!company){
            return res.json({message:"Company profile not found"})
        }

        JobModel.create({
            ...req.body,
            userid:req.userid,
            company:company.company,
            industry:company.industry
        })
        .then(function(data){
            console.log(data)
            res.json(data)
        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// FIND JOBS

app.get("/findjobs",verify,function(req,res){

    JobModel.find()
    .then(function(jobs){

        const companyids=jobs.map(function(item){
            return item.userid
        })

        CompanyModel.find({userid:{$in:companyids}})
        .then(function(company){
            res.json({jobs:jobs,company:company})
        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// MANAGE JOBS

app.get("/managejobs",verify,function(req,res){

    JobModel.find({userid:req.userid})
    .then(function(data){
        console.log(data)
        res.json(data)
    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// APPLY FOR JOB + NOTIFICATION

app.post("/apply",verify,function(req,res){

    JobModel.findById(req.body.jobid)
    .then(function(job){

        if(!job){
            return res.json({message:"Job not found"})
        }

        ApplyModel.create({

            userid:req.userid,
            jobid:req.body.jobid,
            status:"Applied",
            company:job.company,
            industry:job.industry,
            job:job.job,
            category:job.category,
            type:job.type,
            mode:job.mode,
            experience:job.experience,
            salary:job.salary,
            location:job.location,
            description:job.description

        })
        .then(function(data){

            createNotification(
                job.userid,
                req.userid,
                "application",
                "applied for your job",
                data._id
            )
            .then(function(){
                res.json(data)
            })

        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// HOME - EMPLOYEE (FIXED)

app.get("/home",verify,function(req,res){

    ProfileModel.findOne({userid:req.userid})
    .then(function(profile){

        if(!profile){
            return res.json({
                message:"profile not found",
                data:[],
                profile:null
            })
        }

        const jobKeyword = typeof profile.job === "string"
            ? profile.job.trim().split(" ")[0]
            : ""

        return JobModel.find({
            job:{
                $regex:jobKeyword || ".*",
                $options:"i"
            }
        })
        .then(function(data){

            console.log(data)
            console.log(profile)

            res.json({
                data:data,
                profile:profile
            })

        })

    })
    .catch(function(error){

        console.log("HOME ERROR:",error)

        res.status(500).json({
            message:error.message
        })

    })

})


// APPLIED JOBS

app.get("/appliedjob",verify,function(req,res){

    ApplyModel.find({userid:req.userid})
    .then(function(apply){

        const jobids=apply.map(function(item){
            return item.jobid
        })

        JobModel.find({_id:{$in:jobids}})
        .then(function(jobs){

            const companyNames=jobs.map(function(item){
                return item.company
            })

            CompanyModel.find({company:{$in:companyNames}})
            .then(function(company){

                const appliedJobs=jobs.map(function(job){

                    const application=apply.find(function(item){
                        return item.jobid.toString()===job._id.toString()
                    })

                    return {
                        ...job.toObject(),
                        status:application ? application.status : "Applied"
                    }

                })

                res.json({
                    jobs:appliedJobs,
                    company:company
                })

            })

        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// EMPLOYER HOME

app.get("/homeemployer",verify,function(req,res){

    JobModel.find({userid:req.userid})
    .sort({_id:-1})
    .then(function(jobs){

        const jobids=jobs.map(function(item){
            return item._id.toString()
        })

        ApplyModel.find({jobid:{$in:jobids}})
        .then(function(applications){

            CompanyModel.findOne({userid:req.userid})
            .then(function(company){

                res.json({
                    activejobs:jobs.length,
                    applications:applications.length,
                    jobs:jobs,
                    company:company
                })

            })

        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// PORTFOLIO POST

app.post(
    "/portfolio",
    verify,
    portfolioUpload.fields([
        {name:"resume",maxCount:1},
        {name:"projects",maxCount:10},
        {name:"certificates",maxCount:10},
        {name:"samples",maxCount:10}
    ]),
    function(req,res){

        function getArray(value){

            if(!value){
                return []
            }

            if(Array.isArray(value)){
                return value
            }

            try{

                const parsed=JSON.parse(value)

                if(Array.isArray(parsed)){
                    return parsed
                }

                return [parsed]

            }
            catch(error){
                return [value]
            }

        }

        let projectLinks=getArray(req.body.projectLinks)
        let sampleLinks=getArray(req.body.sampleLinks)

        projectLinks=projectLinks.map(function(item){

            if(typeof item==="string"){
                return {
                    name:"",
                    github:item,
                    live:""
                }
            }

            return item

        })

        const update={

            userid:req.userid,
            projectLinks:projectLinks,
            sampleLinks:sampleLinks,

            linkedin:req.body.linkedin || "",
            github:req.body.github || "",
            instagram:req.body.instagram || "",
            facebook:req.body.facebook || "",
            telegram:req.body.telegram || "",
            twitter:req.body.twitter || "",
            youtube:req.body.youtube || "",
            website:req.body.website || ""

        }

        if(req.files.resume && req.files.resume.length>0){
            update.resume=req.files.resume[0].path
        }

        if(req.files.projects && req.files.projects.length>0){
            update.projects=req.files.projects.map(function(item){
                return item.path
            })
        }

        if(req.files.certificates && req.files.certificates.length>0){
            update.certificates=req.files.certificates.map(function(item){
                return item.path
            })
        }

        if(req.files.samples && req.files.samples.length>0){
            update.samples=req.files.samples.map(function(item){
                return item.path
            })
        }

        PortfolioModel.findOneAndUpdate(
            {userid:req.userid},
            {$set:update},
            {new:true,upsert:true,runValidators:true}
        )
        .then(function(data){
            res.json(data)
        })
        .catch(function(error){
            console.log("PORTFOLIO ERROR:",error)
            res.status(500).json({
                message:"Portfolio creation failed",
                error:error.message
            })
        })

    }
)


// VIEW PROFILE - EMPLOYEE OR EMPLOYER

app.get("/viewprofile",verify,function(req,res){

    if(req.status==="employee"){

        ProfileModel.findOne({userid:req.userid})
        .then(function(profile){

            PortfolioModel.findOne({userid:req.userid})
            .then(function(portfolio){

                res.json({
                    status:req.status,
                    profile:profile,
                    company:null,
                    portfolio:portfolio
                })

            })

        })

    }

    else if(req.status==="employer"){

        CompanyModel.findOne({userid:req.userid})
        .then(function(company){

            PortfolioModel.findOne({userid:req.userid})
            .then(function(portfolio){

                res.json({
                    status:req.status,
                    profile:null,
                    company:company,
                    portfolio:portfolio
                })

            })

        })

    }

})


// SAVE JOB

app.post("/savedjob",verify,function(req,res){

    SavedModel.create({
        userid:req.userid,
        savedid:req.body.savedid
    })
    .then(function(saved){

        JobModel.findById(saved.savedid)
        .then(function(data){
            console.log("SAVED:",data)
            res.json(data)
        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// DELETE SAVED JOB

app.post("/deletesavedjob",verify,function(req,res){

    SavedModel.findOneAndDelete({
        savedid:req.body.deleteid,
        userid:req.userid
    })
    .then(function(data){

        console.log("DELETE ID:",req.body.deleteid)
        console.log("USER ID:",req.userid)

        res.json(data)

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// GET SAVED JOBS

app.get("/getsavedjob",verify,function(req,res){

    SavedModel.find({userid:req.userid})
    .then(function(saved){

        const jobids=saved.map(function(item){
            return item.savedid
        })

        JobModel.find({_id:{$in:jobids}})
        .then(function(jobs){

            const companyids=jobs.map(function(item){
                return item.userid
            })

            CompanyModel.find({userid:{$in:companyids}})
            .then(function(data){
                res.json({
                    jobs:jobs,
                    company:data
                })
            })

        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// COMPANY SOCIALS POST

app.post("/companysocials",verify,function(req,res){

    CompanySocialModel.create({
        ...req.body,
        userid:req.userid
    })
    .then(function(data){
        console.log(data)
        res.json(data)
    })

})


// VIEW JOB APPLICANTS

app.get("/viewrequests/:id",verify,function(req,res){

    ApplyModel.find({jobid:req.params.id})
    .then(function(apply){

        const userids=apply.map(function(item){
            return item.userid
        })

        ProfileModel.find({userid:{$in:userids}})
        .then(function(data){
            console.log(data)
            res.json(data)
        })

    })

})


// LOOK PROFILE - EMPLOYEE OR EMPLOYER

app.get("/lookprofile/:id",verify,function(req,res){

    getUserDetails(req.params.id)
    .then(function(details){

        PortfolioModel.findOne({userid:req.params.id})
        .then(function(portfolio){

            res.json({
                profile:details.profile,
                company:details.company,
                portfolio:portfolio
            })

        })

    })

})


// CREATE POST

app.post("/createpost",verify,upload.single("photo"),function(req,res){

    var postData={

        userid:req.userid,
        type:req.body.type,
        content:"",
        photo:"",

        updateType:"",
        jobTitle:"",
        company:"",
        location:"",
        date:"",

        title:"",
        question:"",
        option1:"",
        option2:"",
        duration:""

    }

    if(req.body.type==="photo"){

        postData.content=req.body.content

        if(req.file){
            postData.photo=req.file.path
        }

    }

    else if(req.body.type==="jobupdate"){

        postData.updateType=req.body.updateType
        postData.jobTitle=req.body.jobTitle
        postData.company=req.body.company
        postData.location=req.body.location
        postData.date=req.body.date
        postData.content=req.body.caption

    }

    else if(req.body.type==="article"){

        postData.title=req.body.title
        postData.content=req.body.content

    }

    else if(req.body.type==="poll"){

        postData.question=req.body.question
        postData.option1=req.body.option1
        postData.option2=req.body.option2
        postData.duration=req.body.duration

    }

    else if(req.body.type==="normal"){

        postData.content=req.body.content

    }

    else{

        return res.status(400).json({
            message:"Invalid post type"
        })

    }

    CompanySocialModel.create(postData)
    .then(function(data){

        res.json({
            message:"Post created successfully",
            data:data
        })

    })
    .catch(function(error){

        res.status(500).json({
            message:"Post creation failed",
            error:error.message
        })

    })

})


// GET POSTS

app.get("/createpost",verify,function(req,res){

    CompanySocialModel.find()
    .sort({createdAt:-1})
    .then(function(posts){

        const userids=posts.map(function(item){
            return item.userid
        })

        ProfileModel.find({userid:{$in:userids}})
        .then(function(profiles){

            CompanyModel.find({userid:{$in:userids}})
            .then(function(company){

                res.json({
                    posts:posts,
                    profiles:profiles,
                    company:company
                })

            })

        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// LIKE / UNLIKE POST

app.post("/like",verify,function(req,res){

    LikeModel.findOne({
        userid:req.userid,
        postid:req.body.postid
    })
    .then(function(data){

        if(data){

            return LikeModel.findOneAndDelete({
                userid:req.userid,
                postid:req.body.postid
            })
            .then(function(){
                res.json({
                    message:"Like removed",
                    liked:false
                })
            })

        }

        return LikeModel.create({
            userid:req.userid,
            postid:req.body.postid
        })
        .then(function(data){
            res.json({
                message:"Post liked",
                liked:true,
                data:data
            })
        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// GET ALL LIKES FOR A POST

app.get("/getlikes/:postid",verify,function(req,res){

    LikeModel.find({postid:req.params.postid})
    .then(function(data){
        res.json(data)
    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// GET MY LIKES

app.get("/getmylikes",verify,function(req,res){

    LikeModel.find({userid:req.userid})
    .then(function(data){
        res.json(data)
    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// FOLLOW / UNFOLLOW USER

app.post("/follow",verify,function(req,res){

    FollowModel.findOne({
        followerid:req.userid,
        followingid:req.body.followingid
    })
    .then(function(data){

        if(data){

            return FollowModel.findOneAndDelete({
                followerid:req.userid,
                followingid:req.body.followingid
            })
            .then(function(){
                res.json({
                    message:"Unfollowed",
                    following:false
                })
            })

        }

        return FollowModel.create({
            followerid:req.userid,
            followingid:req.body.followingid
        })
        .then(function(data){
            res.json({
                message:"Followed",
                following:true,
                data:data
            })
        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// GET MY FOLLOWING LIST

app.get("/getfollows",verify,function(req,res){

    FollowModel.find({followerid:req.userid})
    .then(function(data){
        res.json(data)
    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// ADD COMMENT

app.post("/comment",verify,function(req,res){

    CommentModel.create({
        userid:req.userid,
        postid:req.body.postid,
        content:req.body.content
    })
    .then(function(data){
        res.json({
            message:"Comment added",
            data:data
        })
    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// GET COMMENTS FOR A POST

app.get("/getcomments/:postid",verify,function(req,res){

    CommentModel.find({postid:req.params.postid})
    .sort({date:1})
    .then(function(data){
        res.json(data)
    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// NETWORK

app.get("/network",verify,function(req,res){

    CompanyModel.find({userid:{$ne:req.userid}})
    .then(function(company){

        ProfileModel.find({userid:{$ne:req.userid}})
        .then(function(profile){

            res.json({
                company:company,
                profile:profile
            })

        })

    })

})


// SEND CONNECTION REQUEST + NOTIFICATION

app.post("/connect",verify,function(req,res){

    ConnectModel.create({
        ...req.body,
        userid:req.userid,
        status:"pending"
    })
    .then(function(data){

        console.log(data)

        createNotification(
            req.body.connect,
            req.userid,
            "connection",
            "sent you a connection request",
            data._id
        )
        .then(function(){
            res.json(data)
        })

    })

})


// GET CONNECTION REQUESTS

app.get("/getconnect",verify,function(req,res){

    ConnectModel.find({
        connect:req.userid,
        status:"pending"
    })
    .then(function(connect){

        var ids=connect.map(function(item){
            return item.userid
        })

        ProfileModel.find({userid:{$in:ids}})
        .then(function(profile){

            CompanyModel.find({userid:{$in:ids}})
            .then(function(company){

                res.json({
                    connect:connect,
                    profile:profile,
                    company:company
                })

            })

        })

    })

})


// ACCEPT CONNECTION + NOTIFICATION

app.post("/acceptconnect",verify,function(req,res){

    ConnectModel.findOneAndUpdate({

        _id:req.body.requestid,
        connect:req.userid,
        status:"pending"

    },
    {
        status:"accepted"
    },
    {
        new:true
    })
    .then(function(data){

        if(!data){
            return res.status(404).json({
                message:"Request not found"
            })
        }

        console.log(data)

        createNotification(
            data.userid,
            req.userid,
            "accepted",
            "accepted your connection request",
            data._id
        )
        .then(function(){
            res.json(data)
        })

    })

})


// MY CONNECTIONS

app.get("/myconnection",verify,function(req,res){

    ConnectModel.find({

        $or:[
            {userid:req.userid,status:"accepted"},
            {connect:req.userid,status:"accepted"}
        ]

    })
    .then(function(connect){

        var ids=connect.map(function(item){

            if(String(item.userid)===String(req.userid)){
                return item.connect
            }

            return item.userid

        })

        ProfileModel.find({userid:{$in:ids}})
        .then(function(profile){

            CompanyModel.find({userid:{$in:ids}})
            .then(function(company){

                res.json({
                    connect:connect,
                    profile:profile,
                    company:company
                })

            })

        })

    })

})


// MESSAGES CONNECTION LIST

app.get("/messages",verify,function(req,res){

    ConnectModel.find({

        status:"accepted",

        $or:[
            {userid:req.userid},
            {connect:req.userid}
        ]

    })
    .then(function(connect){

        var ids=connect.map(function(item){

            if(String(item.userid)===String(req.userid)){
                return item.connect
            }

            return item.userid

        })

        ProfileModel.find({userid:{$in:ids}})
        .then(function(profile){

            CompanyModel.find({userid:{$in:ids}})
            .then(function(company){

                res.json({
                    connect:connect,
                    profile:profile,
                    company:company
                })

            })

        })

    })

})


// SEND MESSAGE + NOTIFICATION

app.post("/send",verify,function(req,res){

    SendModel.create({
        ...req.body,
        sender:req.userid
    })
    .then(function(data){

        console.log(data)

        createNotification(
            req.body.receiver,
            req.userid,
            "message",
            "sent you a message",
            data._id
        )
        .then(function(){
            res.json(data)
        })

    })

})


// GET CONVERSATION MESSAGES

app.get("/getmessages/:userid",verify,function(req,res){

    var otherUser=req.params.userid

    SendModel.find({

        $or:[
            {sender:req.userid,receiver:otherUser},
            {sender:otherUser,receiver:req.userid}
        ]

    })
    .sort({createdAt:1})
    .then(function(data){

        var result=data.map(function(item){

            return {
                ...item.toObject(),
                mine:String(item.sender)===String(req.userid)
            }

        })

        res.json(result)

    })

})


// GET ALL NOTIFICATIONS

app.get("/notifications",verify,function(req,res){

    NotificationModel.find({
        userid:req.userid
    })
    .sort({createdAt:-1})
    .then(function(data){
        res.json(data)
    })

})


// MY SOCIAL - EMPLOYEE OR EMPLOYER

app.get("/mysocial",verify,function(req,res){

    if(req.status==="employee"){

        ProfileModel.findOne({userid:req.userid})
        .then(function(profile){

            CompanySocialModel.find({userid:req.userid})
            .sort({createdAt:-1})
            .then(function(social){

                res.json({
                    status:req.status,
                    profile:profile,
                    company:null,
                    social:social
                })

            })

        })

    }

    else if(req.status==="employer"){

        CompanyModel.findOne({userid:req.userid})
        .then(function(company){

            CompanySocialModel.find({userid:req.userid})
            .sort({createdAt:-1})
            .then(function(social){

                res.json({
                    status:req.status,
                    profile:null,
                    company:company,
                    social:social
                })

            })

        })

    }

})


// JOB DETAIL

app.get("/jobdetail/:id",verify,function(req,res){

    JobModel.findById(req.params.id)
    .then(function(job){

        if(!job){
            return res.status(404).json({message:"Job not found"})
        }

        CompanyModel.findOne({userid:job.userid})
        .then(function(company){
            res.json({
                job:job,
                company:company
            })
        })

    })

})


// TOPBAR

app.get("/topbar",verify,function(req,res){

    if(req.status==="employee"){

        ProfileModel.findOne({userid:req.userid})
        .then(function(profile){
            res.json({
                profile:profile,
                company:null
            })
        })

    }

    if(req.status==="employer"){

        CompanyModel.findOne({userid:req.userid})
        .then(function(company){
            res.json({
                company:company,
                profile:null
            })
        })

    }

})


// SETTINGS POST

app.post("/settings",verify,function(req,res){

    SettingModel.findOneAndUpdate(
        {userid:req.userid},
        {
            name:req.body.name,
            email:req.body.email,
            username:req.body.username,
            photo:req.body.photo,

            jobAlerts:req.body.jobAlerts,
            messages:req.body.messages,
            networkUpdates:req.body.networkUpdates,
            platformUpdates:req.body.platformUpdates,

            visibility:req.body.visibility,
            onlineStatus:req.body.onlineStatus,

            theme:req.body.theme
        },
        {
            new:true,
            upsert:true
        }
    )
    .then(function(data){

        res.json({
            message:"Settings saved successfully",
            data:data
        })

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// SETTINGS GET

app.get("/settings",verify,function(req,res){

    SettingModel.findOne({userid:req.userid})
    .then(function(data){

        if(!data){
            return res.json({message:"No settings found"})
        }

        res.json(data)

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// DELETE MANAGE JOB

app.post("/deletemanagejob",verify,function(req,res){

    JobModel.findOneAndDelete({
        userid:req.userid,
        _id:req.body.deleteid
    })
    .then(function(data){
        console.log(data)
        res.json(data)
    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// EDIT MANAGE JOB

app.post("/editmanagejob",verify,function(req,res){

    JobModel.findOneAndUpdate(
        {
            _id:req.body.editid,
            userid:req.userid
        },
        {
            $set:{
                job:req.body.job,
                category:req.body.category,
                location:req.body.location,
                salary:req.body.salary,
                experience:req.body.experience,
                type:req.body.type,
                mode:req.body.mode,
                description:req.body.description
            }
        },
        {
            new:true,
            runValidators:true
        }
    )
    .then(function(data){

        if(!data){
            return res.status(404).json({
                message:"Job not found"
            })
        }

        res.json(data)

    })
    .catch(function(error){
        res.status(500).json({message:error.message})
    })

})


// POST DETAILS

app.get("/postdetails/:id",verify,function(req,res){

    const userid=req.params.id

    UsersModel.findById(userid)
    .then(function(user){

        if(!user){
            return res.status(404).json({
                message:"User not found"
            })
        }

        return Promise.all([

            ProfileModel.findOne({
                userid:userid
            }),

            CompanyModel.findOne({
                userid:userid
            }),

            CompanySocialModel.find({
                userid:userid
            }).sort({createdAt:-1})

        ])
        .then(function(data){

            res.json({

                status:user.status || "",

                profile:data[0] || {},

                company:data[1] || {},

                social:data[2] || []

            })

        })

    })
    .catch(function(error){

        console.log("POST DETAILS ERROR:",error)

        res.status(500).json({
            message:"Could not load user details"
        })

    })

})


// START SERVER

const PORT=process.env.PORT||5000

app.listen(PORT,function(){
    console.log("HireHub server running on port "+PORT)
})