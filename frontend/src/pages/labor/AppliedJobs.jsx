import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getAppliedJobs } from "../../services/applicationService";

function AppliedJobs() {

    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        loadAppliedJobs();
    }, []);

    const loadAppliedJobs = async () => {
        try {
            const res = await getAppliedJobs();
            setJobs(res.applications);
        } catch (error) {
            console.log(error);
            alert("Unable to load applied jobs");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Navbar */}

            <div className="bg-blue-700 text-white">
                <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

                    <h1 className="text-2xl font-bold">
                        📄 Applied Jobs
                    </h1>

                    <button
                        onClick={() => navigate("/labor-dashboard")}
                        className="bg-white text-blue-700 px-4 py-2 rounded-lg"
                    >
                        Dashboard
                    </button>

                </div>
            </div>

            {/* Table */}

            <div className="max-w-7xl mx-auto p-6">

                <div className="bg-white rounded-xl shadow overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-blue-700 text-white">
                            <tr>
                                <th className="p-4">Crop</th>
                                <th className="p-4">Farmer</th>
                                <th className="p-4">Village</th>
                                <th className="p-4">Wage</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Status</th>
                            </tr>
                        </thead>

                        <tbody>

                            {jobs.filter(app => app.job).length === 0 ? (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="text-center p-8 text-gray-500"
                                    >
                                        No Applications Yet
                                    </td>
                                </tr>

                            ) : (

                                jobs
                                    .filter(application => application.job)
                                    .map((application) => (

                                        <tr
                                            key={application._id}
                                            className="text-center border-b hover:bg-gray-50"
                                        >

                                            <td className="p-4">
                                                {application.job.cropType}
                                            </td>

                                            <td>
                                                {application.job.farmer?.name}
                                            </td>

                                            <td>
                                                {application.job.village}
                                            </td>

                                            <td>
                                                ₹ {application.job.wagePerDay}
                                            </td>

                                            <td>
                                                {new Date(application.job.workDate).toLocaleDateString()}
                                            </td>

                                            <td>

                                                <span
                                                    className={`px-4 py-2 rounded-full text-white text-sm ${(application.displayStatus || application.status) === "Accepted"
                                                            ? "bg-green-600"
                                                            : (application.displayStatus || application.status) === "Pending"
                                                                ? "bg-yellow-500"
                                                                : (application.displayStatus || application.status) === "Job Full"
                                                                    ? "bg-gray-600"
                                                                    : (application.displayStatus || application.status) === "Completed"
                                                                        ? "bg-blue-600"
                                                                        : "bg-red-500"
                                                        }`}
                                                >
                                                    {application.displayStatus || application.status}
                                                </span>

                                            </td>

                                        </tr>

                                    ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default AppliedJobs;