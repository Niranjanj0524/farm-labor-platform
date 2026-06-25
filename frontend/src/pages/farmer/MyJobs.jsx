import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyJobs, deleteJob } from "../../services/jobService";
import { completeJob } from "../../services/jobService";

function MyJobs() {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {

        try {
            const res = await getMyJobs();
            setJobs(res.jobs);
        } catch (error) {
            console.log(error);
            alert("Unable to load jobs");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Delete this job?");
        if (!confirmDelete) return;

        try {
            const res = await deleteJob(id);
            alert(res.message);
            fetchJobs();
        } catch (error) {
            alert(error.response?.data?.message);
        }
    };

    const handleComplete = async (jobId) => {

        try {

            const res = await completeJob(jobId);

            alert(res.message);

            loadJobs(); // or fetchJobs(), whichever function reloads the jobs

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to complete job"
            );

        }

    };

    if (loading) {

        return (
            <div className="min-h-screen flex justify-center items-center">
                <h1 className="text-3xl font-bold text-green-700">
                    Loading Jobs...
                </h1>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navbar */}
            <div className="bg-green-700 text-white shadow">
                <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
                    <h1 className="text-2xl font-bold">
                        📋 My Jobs
                    </h1>
                    <button
                        onClick={() => navigate("/farmer-dashboard")}
                        className="bg-white text-green-700 px-4 py-2 rounded-lg font-semibold"
                    >
                        Back
                    </button>
                </div>
            </div>
            <div className="max-w-7xl mx-auto p-6">
                <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-green-600 text-white">
                            <tr>
                                <th className="p-4">Crop</th>
                                <th className="p-4">Work Type</th>
                                <th className="p-4">Workers</th>
                                <th className="p-4">Wage</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {jobs.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="text-center p-8 text-gray-500"
                                    >
                                        No jobs posted yet.
                                    </td>
                                </tr>
                            ) : (

                                jobs.map((job) => (

                                    <tr
                                        key={job._id}
                                        className="border-b text-center hover:bg-gray-50"
                                    >
                                        <td className="p-4">{job.cropType}</td>
                                        <td>{job.workType}</td>
                                        <td>{job.workersRequired}</td>
                                        <td>₹ {job.wagePerDay}</td>
                                        <td>{new Date(job.workDate).toLocaleDateString()}</td>
                                        <td>
                                            <span
                                                className={`px-3 py-1 rounded-full text-white text-sm
                        ${job.status === "Open"
                                                        ? "bg-green-500"
                                                        : job.status === "Pending"
                                                            ? "bg-yellow-500"
                                                            : "bg-blue-500"
                                                    }`}
                                            >
                                                {job.status}
                                            </span>
                                        </td>
                                        <td>

                                            <button
                                                onClick={() => navigate(`/farmer/edit-job/${job._id}`)}
                                                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded mr-2"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(job._id)}
                                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default MyJobs;