const mongoose = require("mongoose");

const farmerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    mobile: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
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

    farmSize: {
      type: Number,
      required: true,
    },

    cropType: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Farmer", farmerSchema);