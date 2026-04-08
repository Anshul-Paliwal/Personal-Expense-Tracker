const mongoose = require("mongoose");

const connectDB = async () => {
  const atlasUri = process.env.MONGO_URI;
  const localUri = "mongodb://127.0.0.1:27017/expense-tracker";
  const mongoUri = atlasUri || localUri;

  mongoose.set("strictQuery", false);

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return;
  } catch (error) {
    console.error("Database connection failed:");
    console.error(error.message);

    if (atlasUri) {
      console.warn(
        "Atlas connection failed; trying local MongoDB fallback at mongodb://127.0.0.1:27017/expense-tracker"
      );
      try {
        const conn = await mongoose.connect(localUri);
        console.log(`MongoDB Connected (local): ${conn.connection.host}`);
        return;
      } catch (fallbackError) {
        console.error("Local MongoDB fallback also failed:");
        console.error(fallbackError.message);
      }
    }

    console.error(
      "Tip: For MongoDB Atlas, whitelist your current IP in the Atlas Network Access settings (or use 0.0.0.0/0 for dev)."
    );
    console.error(
      "Tip: Start a local MongoDB server and/or update MONGO_URI in .env to a working connection string."
    );
    process.exit(1);
  }
};

module.exports = connectDB;