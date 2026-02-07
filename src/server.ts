import dotenv from "dotenv";
dotenv.config({ path: ".env" });

import mongoose from "mongoose";
import app from "./app";

const PORT = process.env.PORT || "5001";

console.log("RAW ENV:", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => console.error("Error connecting to MongoDB:", error));