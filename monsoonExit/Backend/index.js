const mongoose = require("mongoose");
mongoose
  .connect("mongodb://127.0.0.1:27017/monsoonExit", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log("Connection error:", error);
  });