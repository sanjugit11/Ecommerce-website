import mongoose from "mongoose";
import colors from "colors";

const connectDb = async () => {
  try {
    if (!process.env.MONGO_URL) {
      throw new Error("MONGO_URL is missing. Add it to your .env file.");
    }

    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log(
      `connection to mongodb database ${conn.connection.host}`.bgCyan.white
    );
  } catch (error) {
    console.log(`error in mongoDB ${error.message}`.bgRed.white);

    if (
      error.code === "ENOTFOUND" &&
      process.env.MONGO_URL?.includes("mongodb+srv://")
    ) {
      console.log(
        "MongoDB Atlas SRV lookup failed. Check that your .env MONGO_URL cluster hostname is correct and that DNS/network access is available.".yellow
      );
    }

    throw error;
  }
};

export default connectDb;
