import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getApplicants,
    acceptApplication,
    rejectApplication
} from "../../services/applicationService";

function Applicants() {

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);

    useEffect(() => {
        loadApplicants();
    }, []);

    const loadApplicants = async () => {
        try {
            const res = await getApplicants();
            setApplications(res.applications);
        } catch (error) {
            console.log(error);
            alert("Unable to load applicants");
        }
    };

    const handleAccept = async (id) => {
        try {

            const res = await acceptApplication(id);

            alert(res.message);

            loadApplicants();

        } catch (error) {

            console.log(error);

            alert(error.response?.data?.message || "Failed to Accept");

        }
    };

    const handleReject = async (id) => {
        try {

            const res = await rejectApplication(id);

            alert(res.message);

            loadApplicants();

        } catch (error) {

            console.log(error);

            alert(error.response?.data?.message || "Failed to Reject");

        }
    };

    const isJobFull = (application) => {
        return (
            application.job &&
            application.job.acceptedWorkers >= application.job.workersRequired
        );
    };

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Navbar */}

            <div className="bg-green-700 text-white shadow">

                <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

                    <h1 className="text-2xl font-bold">
                        👨‍🌾 Job Applicants
                    </h1>

                    <button
                        onClick={() => navigate("/farmer-dashboard")}
                        className="bg-white text-green-700 px-4 py-2 rounded-lg"
                    >
                        Dashboard
                    </button>

                </div>

            </div>

            {/* Table */}

            <div className="max-w-7xl mx-auto p-6">
                <div className="bg-white rounded-xl shadow overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-green-700 text-white">
                            <tr>
                                <th className="p-4">Labor</th>
                                <th className="p-4">Mobile</th>
                                <th className="p-4">Skill</th>
                                <th className="p-4">Experience</th>
                                <th className="p-4">Job</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {applications.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="text-center p-8 text-gray-500"
                                    >
                                        No Applicants Yet
                                    </td>
                                </tr>
                            ) : (
                                applications.map((application) => (
                                    <tr
                                        key={application._id}
                                        className="text-center border-b hover:bg-gray-50"
                                    >
                                        <td className="p-4">
                                            {application.labor?.name || "-"}
                                        </td>
                                        <td>
                                            {application.labor?.mobile || "-"}
                                        </td>
                                        <td>
                                            {application.labor?.skill || "-"}
                                        </td>
                                        <td>
                                            {application.labor?.experience || "-"}
                                        </td>
                                        <td>
                                            {application.job?.cropType || "-"}
                                        </td>
                                        <td>
                                            <span
                                                className={`px-3 py-2 rounded-full text-white
                                                ${application.status === "Accepted"
                                                        ? "bg-green-600"
                                                        : application.status === "Rejected"
                                                            ? "bg-red-600"
                                                            : "bg-yellow-500"
                                                    }`}
                                            >
                                                {application.status}
                                            </span>
                                        </td>
                                        <td>
                                            {application.status === "Pending" ? (
                                                isJobFull(application) ? (
                                                    <span className="bg-red-600 text-white px-3 py-2 rounded-lg">
                                                        Job Full
                                                    </span>
                                                ) : (
                                                    <>
                                                        <button
                                                            onClick={() => handleAccept(application._id)}
                                                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded mr-2"
                                                        >
                                                            Accept
                                                        </button>

                                                        <button
                                                            onClick={() => handleReject(application._id)}
                                                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded"
                                                        >
                                                            Reject
                                                        </button>
                                                    </>
                                                )
                                            ) : (
                                                <span className="text-gray-500 font-semibold">
                                                    Action Completed
                                                </span>
                                            )}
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
export default Applicants;
