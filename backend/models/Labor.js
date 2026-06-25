const mongoose = require("mongoose");

const laborSchema = new mongoose.Schema(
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

    age: {
      type: Number,
      required: true,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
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

    skill: {
      type: String,
      enum: [
        "Harvesting",
        "Sowing",
        "Weeding",
        "Sugarcane Cutting",
        "Tractor Driver",
        "Sprayer Operator",
      ],
      required: true,
    },

    experience: {
      type: String,
      enum: ["Beginner", "Intermediate", "Expert"],
      required: true,
    },

    availability: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Labor", laborSchema);