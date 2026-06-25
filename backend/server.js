const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const farmerRoutes = require("./routes/farmerRoutes");
const laborRoutes = require("./routes/laborRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const ratingRoutes = require("./routes/ratingRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use("/api/farmers", farmerRoutes);

app.use("/api/labor", laborRoutes);

app.use("/api/jobs", jobRoutes);

app.use("/api/application", applicationRoutes);

app.use("/api/ratings", ratingRoutes);

app.get("/", (req, res) => {
  res.send("Farm Labor Booking API Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});

