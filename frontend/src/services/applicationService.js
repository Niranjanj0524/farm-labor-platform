import axios from "axios";

const APPLICATION_API = "http://localhost:5000/api/application";
const JOB_API = "http://localhost:5000/api/jobs";

const getToken = () => ({
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
});

// ================= APPLY JOB =================

export const applyJob = async (jobId) => {
    const response = await axios.post(
        `${APPLICATION_API}/apply/${jobId}`,
        {},
        getToken()
    );

    return response.data;
};

// ================= AVAILABLE JOBS =================

export const getAvailableJobs = async (filters = {}) => {

    const response = await axios.get(
        `${JOB_API}/available`,
        {
            params: filters,
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        }
    );

    return response.data;
};

// ================= MY APPLIED JOBS =================

export const getAppliedJobs = async () => {
    const response = await axios.get(
        `${APPLICATION_API}/my-applications`,
        getToken()
    );

    return response.data;
};

// ================= FARMER APPLICANTS =================

export const getApplicants = async () => {
    const response = await axios.get(
        `${APPLICATION_API}/applicants`,
        getToken()
    );

    return response.data;
};

// ================= ACCEPT APPLICATION =================

export const acceptApplication = async (applicationId) => {
    const response = await axios.put(
        `${APPLICATION_API}/accept/${applicationId}`,
        {},
        getToken()
    );

    return response.data;
};

// ================= REJECT APPLICATION =================

export const rejectApplication = async (applicationId) => {
    const response = await axios.put(
        `${APPLICATION_API}/reject/${applicationId}`,
        {},
        getToken()
    );

    return response.data;
};

export const getLaborWorkHistory = async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get(
        "http://localhost:5000/api/application/work-history",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};

export const getLaborDashboardStats = async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get(
        "http://localhost:5000/api/application/dashboard-stats",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};