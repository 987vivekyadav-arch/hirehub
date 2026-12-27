import mongoose from "mongoose";

const SettingSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        unique: true,
        ref: "User"
    },

    // Account
    name: String,
    email: String,
    username: String,
    photo: String,

    // Notifications
    jobAlerts: {
        type: Boolean,
        default: true
    },
    messages: {
        type: Boolean,
        default: true
    },
    networkUpdates: {
        type: Boolean,
        default: false
    },
    platformUpdates: {
        type: Boolean,
        default: true
    },

    // Privacy
    visibility: {
        type: String,
        default: "public"
    },
    onlineStatus: {
        type: Boolean,
        default: true
    },

    // Appearance
    theme: {
        type: String,
        default: "dark"
    }

})

const SettingModel = mongoose.model("Setting", SettingSchema)

export default SettingModel;