const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("==================================");
    console.log("InterviewiQ Database Connected ✅");
    console.log("Database Name:", mongoose.connection.name);
    console.log("==================================");

  } catch (error) {
    console.error("Database Connection Failed ❌");
    console.error(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;