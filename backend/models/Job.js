const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farmer",
      required: true,
    },
    cropType: {
      type: String,
      required: true,
    },
    workType: {
      type: String,
      required: true,
    },
    workersRequired: {
      type: Number,
      required: true,
    },
    acceptedWorkers: {
      type: Number,
      default: 0,
    },
    wagePerDay: {
      type: Number,
      required: true,
    },
    workDate: {
      type: Date,
      required: true,
    },
    village: {
      type: String,
      required: true,
    },
    taluka: {
      type: String,
      required: true,
    },
    district: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Open", "Full", "Completed"],
      default: "Open",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Job", jobSchema);
