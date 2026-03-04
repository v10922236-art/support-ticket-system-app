const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const ticketRoutes = require("./routes/ticketRoutes");
const responseRoutes = require("./routes/responseRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/supporttickets")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api", ticketRoutes);
app.use("/api", responseRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
