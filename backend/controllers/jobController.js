const Job = require("../models/Job");

const createJob = async (req, res) => {
  console.log("✅ jobRoutes loaded");
  try {
    const job = new Job({
      farmer: req.user.id,
      cropType: req.body.cropType,
      workType: req.body.workType,
      workersRequired: req.body.workersRequired,
      wagePerDay: req.body.wagePerDay,
      workDate: req.body.workDate,
      village: req.body.village,
      taluka: req.body.taluka,
      district: req.body.district,
      description: req.body.description,
    });
    await job.save();
    res.status(201).json({
      success: true,
      message: "Job Posted Successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getFarmerJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      farmer: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAvailableJobs = async (req, res) => {
  try {
    const { search, cropType, village, minWage, workDate, sort } = req.query;

    let filter = {
      status: "Open",
    };

    // Search by crop type or village
    if (search) {
      filter.$or = [
        {
          cropType: {
            $regex: search,
            $options: "i",
          },
        },
        {
          village: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // Crop Filter
    if (cropType) {
      filter.cropType = cropType;
    }

    // Village Filter
    if (village) {
      filter.village = village;
    }

    // Minimum Wage Filter
    if (minWage) {
      filter.wagePerDay = {
        $gte: Number(minWage),
      };
    }

    // Work Date Filter
    if (workDate) {
      filter.workDate = workDate;
    }

    let query = Job.find(filter).populate("farmer", "name mobile");

    // Sorting
    if (sort === "high") {
      query = query.sort({ wagePerDay: -1 });
    } else if (sort === "low") {
      query = query.sort({ wagePerDay: 1 });
    } else if (sort === "date") {
      query = query.sort({ workDate: 1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const jobs = await query;

    res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        messgae: "Job Not Found",
      });
    }
    if (job.farmer.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }
    const updateJob = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(200).json({
      success: true,
      message: "Job Updated Successfuly",
      job: updateJob,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job Not Found",
      });
    }
    if (job.farmer.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }
    await Job.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Job Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job Not Found",
      });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const completeJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job Not Found",
      });
    }

    if (job.farmer.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    job.status = "Completed";

    await job.save();

    res.status(200).json({
      success: true,
      message: "Job Completed Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    console.log("========== Dashboard ==========");
    console.log("User:", req.user);

    const jobs = await Job.find({
      farmer: req.user.id,
    });

    console.log("Jobs:", jobs);

    const totalJobs = jobs.length;

    const pendingJobs = jobs.filter((job) => job.status === "Open").length;

    const completedJobs = jobs.filter(
      (job) => job.status === "Completed",
    ).length;

    let hiredWorkers = 0;

    jobs.forEach((job) => {
      hiredWorkers += job.acceptedWorkers || 0;
    });

    res.json({
      success: true,
      totalJobs,
      pendingJobs,
      completedJobs,
      hiredWorkers,
    });
  } catch (error) {
    console.log("========== ERROR ==========");
    console.log(error);
    console.log(error.stack);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getWorkHistory = async (req, res) => {
  console.log("✅ getWorkHistory route hit");

  try {
    const Application = require("../models/Application");

    const jobs = await Job.find({
      farmer: req.user.id,
      status: "Completed",
    }).sort({ workDate: -1 });

    for (let job of jobs) {
      const applications = await Application.find({
        job: job._id,
        status: "Accepted",
      }).populate("labor", "name mobile");

      job._doc.applications = applications;
    }

    res.status(200).json({
      success: true,
      jobs,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createJob,
  getFarmerJobs,
  getAvailableJobs,
  updateJob,
  deleteJob,
  getJobById,
  completeJob,
  getDashboardStats,
  getWorkHistory,
};
