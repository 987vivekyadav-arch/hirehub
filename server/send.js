import mongoose from "mongoose"


const SendSchema=mongoose.Schema({

message:String,
sender:String,
receiver:String

})

 const SendModel=
mongoose.model("send",SendSchema)

export default SendModel;