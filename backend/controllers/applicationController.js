const Application = require("../models/Application");
const Job = require("../models/Job");

// ================= APPLY JOB =================

const applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job Not Found",
      });
    }

    // Job Completed / Full

    if (job.status !== "Open") {
      return res.status(400).json({
        success: false,
        message: `Job is ${job.status}`,
      });
    }

    // Job Expired

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const workDate = new Date(job.workDate);
    workDate.setHours(0, 0, 0, 0);

    if (workDate < today) {
      return res.status(400).json({
        success: false,
        message: "Job has expired",
      });
    }

    // Job Full

    if (job.acceptedWorkers >= job.workersRequired) {
      return res.status(400).json({
        success: false,
        message: "Job is Full",
      });
    }

    const alreadyApplied = await Application.findOne({
      job: req.params.jobId,
      labor: req.user.id,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: "Already Applied",
      });
    }

    const application = await Application.create({
      job: job._id,
      farmer: job.farmer,
      labor: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Application Submitted Successfully",
      application,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET LABOR APPLIED JOBS =================

const getAppliedJobs = async (req, res) => {
  try {
    const applications = await Application.find({
      labor: req.user.id,
    })
      .populate({
        path: "job",
        populate: {
          path: "farmer",
          select: "name mobile",
        },
      })
      .sort({ createdAt: -1 });

    const updatedApplications = applications.map((application) => {
      const app = application.toObject();

      if (app.status === "Pending" && app.job && app.job.status === "Full") {
        app.displayStatus = "Job Full";
      } else if (
        app.status === "Pending" &&
        app.job &&
        app.job.status === "Completed"
      ) {
        app.displayStatus = "Completed";
      } else {
        app.displayStatus = app.status;
      }

      return app;
    });

    res.status(200).json({
      success: true,
      applications: updatedApplications,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET FARMER APPLICANTS =================

const getApplicants = async (req, res) => {
  try {
    const applications = await Application.find({
      farmer: req.user.id,
    })
      .populate("labor")
      .populate("job");

    res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= ACCEPT APPLICATION =================

const acceptApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application Not Found",
      });
    }

    if (application.farmer.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (application.status === "Accepted") {
      return res.status(400).json({
        success: false,
        message: "Application Already Accepted",
      });
    }

    const job = await Job.findById(application.job);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job Not Found",
      });
    }

    if (job.status !== "Open") {
      return res.status(400).json({
        success: false,
        message: `Job is ${job.status}`,
      });
    }

    if (job.acceptedWorkers >= job.workersRequired) {
      job.status = "Full";
      await job.save();

      return res.status(400).json({
        success: false,
        message: "Job is Full",
      });
    }

    // Accept application
    application.status = "Accepted";
    await application.save();

    // Increase accepted workers
    job.acceptedWorkers += 1;

    // Make job full if required workers reached
    if (job.acceptedWorkers === job.workersRequired) {
      job.status = "Full";
    }

    await job.save();

    return res.status(200).json({
      success: true,
      message: "Application Accepted Successfully",
      application,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ================= REJECT APPLICATION =================

const rejectApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application Not Found",
      });
    }

    if (application.farmer.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    application.status = "Rejected";

    await application.save();

    res.status(200).json({
      success: true,
      message: "Application Rejected Successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getLaborWorkHistory = async (req, res) => {
  try {
    const applications = await Application.find({
      labor: req.user.id,
      status: "Accepted",
    })
      .populate({
        path: "job",
        match: { status: "Completed" },
        populate: {
          path: "farmer",
          select: "name mobile",
        },
      })
      .sort({ createdAt: -1 });

    const completedJobs = applications.filter(
      (application) => application.job !== null
    );

    res.status(200).json({
      success: true,
      jobs: completedJobs,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getLaborDashboardStats = async (req, res) => {
    try {

        const appliedJobs = await Application.countDocuments({
            labor: req.user.id
        });

        const completedJobs = await Application.countDocuments({
            labor: req.user.id,
            status: "Completed"
        });

        const availableJobs = await Job.countDocuments({
            status: "Open"
        });

        // Temporary rating
        const rating = 5;

        res.json({
            success: true,
            appliedJobs,
            availableJobs,
            completedJobs,
            rating
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
  applyJob,
  getAppliedJobs,
  getApplicants,
  acceptApplication,
  rejectApplication,
  getLaborWorkHistory,
  getLaborDashboardStats
};
