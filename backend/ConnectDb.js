import mongoose from "mongoose";

const ConnectDb = async () => {
    try {
        const options = {
            dbName : "Portfolio",
        }
        await mongoose.connect("mongodb://localhost:27017", options);
        console.log("Database Connected");
    } catch (error) {
        console.log(error.message);
    }
};

export default ConnectDb;