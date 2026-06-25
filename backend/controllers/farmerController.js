const Farmer = require("../models/Farmer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ================= REGISTER FARMER =================

const registerFarmer = async (req, res) => {
  try {
    const existingFarmer = await Farmer.findOne({
      mobile: req.body.mobile,
    });

    if (existingFarmer) {
      return res.status(400).json({
        success: false,
        message: "Mobile number already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const farmer = new Farmer({
      name: req.body.name,
      mobile: req.body.mobile,
      password: hashedPassword,
      village: req.body.village,
      taluka: req.body.taluka,
      district: req.body.district,
      farmSize: req.body.farmSize,
      cropType: req.body.cropType,
    });

    await farmer.save();

    res.status(201).json({
      success: true,
      message: "Farmer Registered Successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= LOGIN FARMER =================

// ================= LOGIN FARMER =================

const loginFarmer = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    // ===== DEBUG LOGS =====
    console.log("Request Body:", req.body);
    console.log("Searching Mobile:", mobile);

    const allFarmers = await Farmer.find();
    console.log("All Farmers:", allFarmers);

    const farmer = await Farmer.findOne({ mobile });

    console.log("Found Farmer:", farmer);

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer Not Found",
      });
    }

    const isMatch = await bcrypt.compare(password, farmer.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: farmer._id,
      },
      "mysecretkey",
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      farmer: {
        id: farmer._id,
        name: farmer.name,
        mobile: farmer.mobile,
        village: farmer.village,
        taluka: farmer.taluka,
        district: farmer.district,
        farmSize: farmer.farmSize,
        cropType: farmer.cropType,
      },
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= FARMER DASHBOARD =================

const getFarmerDashboard = async (req, res) => {
  try {

    const farmer = await Farmer.findById(req.user.id).select("-password");

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Dashboard Loaded Successfully",
      farmer,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const getFarmerProfile = async (req, res) => {
    try {
        const farmer = await Farmer.findById(req.user.id).select("-password");

        if (!farmer) {
            return res.status(404).json({
                success: false,
                message: "Farmer Not Found"
            });
        }

        res.status(200).json({
            success: true,
            farmer
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ================= UPDATE FARMER PROFILE =================

const updateFarmerProfile = async (req, res) => {
    try {

        const farmer = await Farmer.findById(req.user.id);

        if (!farmer) {
            return res.status(404).json({
                success: false,
                message: "Farmer Not Found"
            });
        }

        farmer.name = req.body.name;
        farmer.mobile = req.body.mobile;
        farmer.village = req.body.village;
        farmer.taluka = req.body.taluka;
        farmer.district = req.body.district;
        farmer.farmSize = req.body.farmSize;
        farmer.cropType = req.body.cropType;

        await farmer.save();

        res.status(200).json({
            success: true,
            message: "Profile Updated Successfully",
            farmer
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ================= CHANGE PASSWORD =================

const changeFarmerPassword = async (req, res) => {
    try {

        const { currentPassword, newPassword } = req.body;

        const farmer = await Farmer.findById(req.user.id);

        if (!farmer) {
            return res.status(404).json({
                success: false,
                message: "Farmer Not Found"
            });
        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            farmer.password
        );

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Current Password is Incorrect"
            });
        }

        if (currentPassword === newPassword) {
            return res.status(400).json({
                success: false,
                message: "New Password must be different"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        farmer.password = hashedPassword;

        await farmer.save();

        res.status(200).json({
            success: true,
            message: "Password Changed Successfully"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    registerFarmer,
    loginFarmer,
    getFarmerDashboard,
    getFarmerProfile,
    updateFarmerProfile,
    changeFarmerPassword
};