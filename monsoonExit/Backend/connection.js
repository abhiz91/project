const mongoose = require("mongoose");

// Replace with your actual MongoDB connection string
mongoose
  .connect("mongodb://127.0.0.1:27017/yourDatabaseName")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });