import mongoose from "mongoose"

const FollowSchema = new mongoose.Schema({
    followerid: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    followingid: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
})

FollowSchema.index(
    { followerid: 1, followingid: 1 },
    { unique: true }
)

const FollowModel = mongoose.model("follows", FollowSchema)

export default FollowModel