import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URI);
    console.log("MongoDB connectat");
  } catch (err) {
    console.log("Error conectat a MongoDB:", err.message);
    process.exit(1);
  }
};

export default connectDB;
