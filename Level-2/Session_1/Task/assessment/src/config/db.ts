import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => {
  const uri =process.env.MONGODB_URI;
  await mongoose.connect(uri?uri:'', {})  .then(() => {
    console.log('Connected to MongoDB');
  })
      .catch((err) => {
        console.error('MongoDB connection error:', err);
      });


};
