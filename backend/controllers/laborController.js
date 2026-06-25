const Labor = require("../models/Labor");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ================= REGISTER LABOR =================

const registerLabor = async (req, res) => {
  try {
    const existingLabor = await Labor.findOne({
      mobile: req.body.mobile,
    });

    if (existingLabor) {
      return res.status(400).json({
        success: false,
        message: "Mobile number already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const labor = new Labor({
      name: req.body.name,
      mobile: req.body.mobile,
      password: hashedPassword,
      age: req.body.age,
      gender: req.body.gender,
      village: req.body.village,
      taluka: req.body.taluka,
      district: req.body.district,
      skill: req.body.skill,
      experience: req.body.experience,
      availability: req.body.availability,
    });

    await labor.save();

    res.status(201).json({
      success: true,
      message: "Labor Registered Successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= LOGIN LABOR =================

const loginLabor = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    const labor = await Labor.findOne({ mobile });

    if (!labor) {
      return res.status(404).json({
        success: false,
        message: "Labor Not Found",
      });
    }

    const isMatch = await bcrypt.compare(password, labor.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: labor._id,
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
      labor: {
        id: labor._id,
        name: labor.name,
        mobile: labor.mobile,
        village: labor.village,
        skill: labor.skill,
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

const getLaborProfile = async (req, res) => {
    try {

        const labor = await Labor.findById(req.user.id).select("-password");

        if (!labor) {
            return res.status(404).json({
                success: false,
                message: "Labor Not Found"
            });
        }

        res.status(200).json({
            success: true,
            labor
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const updateLaborProfile = async (req, res) => {
    try {

        const labor = await Labor.findById(req.user.id);

        if (!labor) {
            return res.status(404).json({
                success: false,
                message: "Labor Not Found"
            });
        }

        labor.name = req.body.name;
        labor.mobile = req.body.mobile;
        labor.village = req.body.village;
        labor.taluka = req.body.taluka;
        labor.district = req.body.district;
        labor.skill = req.body.skill;
        labor.experience = req.body.experience;

        await labor.save();

        res.status(200).json({
            success: true,
            message: "Profile Updated Successfully",
            labor
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const changeLaborPassword = async (req, res) => {
    try {

        const { currentPassword, newPassword } = req.body;

        const labor = await Labor.findById(req.user.id);

        if (!labor) {
            return res.status(404).json({
                success: false,
                message: "Labor Not Found"
            });
        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            labor.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Current Password is Incorrect"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        labor.password = hashedPassword;

        await labor.save();

        res.status(200).json({
            success: true,
            message: "Password Updated Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


module.exports = {
  registerLabor,
  loginLabor,
  getLaborProfile,
  updateLaborProfile,
  changeLaborPassword
};