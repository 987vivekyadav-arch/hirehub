import mongoose from "mongoose"


const ConnectSchema=mongoose.Schema({

userid:String,
connect:String,
status:{
    type:String,
    default:"pending"
}

})

 const ConnectModel=
mongoose.model("connect",ConnectSchema)

export default ConnectModel;