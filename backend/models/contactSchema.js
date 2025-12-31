import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    firstName : {
        type : String,
        required : true,
    },
    lastName : String,

    email : {
        type : String,
        required : true,
    },
    subject : String,

    message : {
        type : String,
        required : true,
    },

    createdAt : {
        type : Date,
        default : Date.now
    }
});

const contactModel = mongoose.model("Contact", contactSchema);
export default contactModel;