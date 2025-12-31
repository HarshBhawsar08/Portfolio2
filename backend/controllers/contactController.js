import contactModel from "../models/contactSchema.js";

export const createContact = async (req, res) => {
    try {
        const {firstName, lastName, email, subject, message} = req.body;
        if(!firstName || !email || !message){
            return res.status(400).json({ message : "Required field is missing"});
        }
        const newMessage = new contactModel({
            firstName,
            lastName,
            email,
            message,
            subject
        });

        await newMessage.save();
        res.status(200).json({ message : "Message sent successfully"});
    } catch (error) {
        res.status(500).json({ message : "server error"});
    }
};