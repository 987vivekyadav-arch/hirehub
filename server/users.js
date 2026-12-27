import mongoose from "mongoose"


const UserSchema=mongoose.Schema({

email:String,
password:String,
status:String

})

 const UsersModel=
mongoose.model("register",UserSchema)

export default UsersModel;