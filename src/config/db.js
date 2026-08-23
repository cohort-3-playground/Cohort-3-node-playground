// DB.js connects the app to database.

const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://priyeshgupta27111999_db_user:LearningBackend@notes-cluster.eowcdku.mongodb.net/")
        console.log("DB connected successfully")
    } catch (error) {
        console.log("DB connection failed with error: ", error)
    }
}

module.exports = connectDB;