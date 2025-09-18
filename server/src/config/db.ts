import mongoose from "mongoose";
import { MONGO_URI } from "../constants/env";

export const connectDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connect Database Successfully");
  } catch (error) {
    console.log("Cloud not connect to database", error);
  }
};
