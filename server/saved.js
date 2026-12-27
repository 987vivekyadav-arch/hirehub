import mongoose from "mongoose";

const SavedSchema = new mongoose.Schema({

    userid: String,
    savedid: String

});

const SavedModel = mongoose.model("Saved", SavedSchema);

export default SavedModel;