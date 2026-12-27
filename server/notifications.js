import mongoose from "mongoose"

const NotificationSchema = new mongoose.Schema({

  userid:String,
  sender:String,
  type:String,
  message:String,
  relatedid:String,
  read:{
    type:Boolean,
    default:false
  }

},{timestamps:true})

const NotificationModel = mongoose.model("notification",NotificationSchema)

export default NotificationModel