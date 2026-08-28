// DB.js connects the app to database.

const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.mongodb_uri)
        console.log("DB connected successfully")
    } catch (error) {
        console.log("DB connection failed with error: ", error)
    }
}

module.exports = connectDB;