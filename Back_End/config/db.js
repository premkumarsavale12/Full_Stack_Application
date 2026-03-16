const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://premsavale112:prem@cluster0.5vvteao.mongodb.net/Simple");
    console.log("MongoDB Atlas Connected");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

module.exports = connectDB;