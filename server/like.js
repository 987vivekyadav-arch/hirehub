import mongoose from "mongoose"

const LikeSchema = new mongoose.Schema({
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    postid: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
})

LikeSchema.index({ userid: 1, postid: 1 }, { unique: true })

const LikeModel = mongoose.model("likes", LikeSchema)

export default LikeModel