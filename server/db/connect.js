import mongoose from "mongoose";

export default async function connectDB() {
  try {
    const uri = process.env.NUXT_MONGO_URI;
    if (!uri) throw new Error("NUXT_MONGO_URI not found in .env file");

    await mongoose.connect(uri);
    console.log("✅ MongoDB connected successfully!");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    throw err;
  }
}
