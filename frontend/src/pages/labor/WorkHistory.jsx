import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getLaborWorkHistory } from "../../services/applicationService";

function WorkHistory() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            setLoading(true);

            const res = await getLaborWorkHistory();

            setJobs(res.jobs);
        } catch (error) {
            console.log(error);

            alert("Unable to load work history");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Navbar */}

            <div className="bg-blue-700 text-white shadow">

                <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

                    <h1 className="text-2xl font-bold">
                        📜 Work History
                    </h1>

                    <button
                        onClick={() => navigate("/labor-dashboard")}
                        className="bg-white text-blue-700 px-4 py-2 rounded-lg hover:bg-gray-200"
                    >
                        Dashboard
                    </button>

                </div>

            </div>

            <div className="max-w-7xl mx-auto p-6">

                {loading ? (

                    <div className="text-center text-xl">
                        Loading...
                    </div>

                ) : jobs.length === 0 ? (

                    <div className="bg-white rounded-xl shadow-lg p-10 text-center">

                        <h2 className="text-2xl font-bold text-gray-600">
                            No Completed Work Found
                        </h2>

                    </div>

                ) : (

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {jobs.map((application) => (

                            <div
                                key={application._id}
                                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
                            >

                                <h2 className="text-2xl font-bold text-blue-700">
                                    {application.job.cropType}
                                </h2>

                                <p className="mt-3">
                                    <strong>Work :</strong>{" "}
                                    {application.job.workType}
                                </p>

                                <p>
                                    <strong>Wage :</strong> ₹{" "}
                                    {application.job.wagePerDay}/day
                                </p>

                                <p>
                                    <strong>Date :</strong>{" "}
                                    {new Date(
                                        application.job.workDate
                                    ).toLocaleDateString()}
                                </p>

                                <p>
                                    <strong>Village :</strong>{" "}
                                    {application.job.village}
                                </p>

                                <p>
                                    <strong>Taluka :</strong>{" "}
                                    {application.job.taluka}
                                </p>

                                <p>
                                    <strong>District :</strong>{" "}
                                    {application.job.district}
                                </p>

                                <hr className="my-4" />

                                <h3 className="font-bold text-green-700">
                                    Farmer Details
                                </h3>

                                <p>
                                    <strong>Name :</strong>{" "}
                                    {application.job.farmer.name}
                                </p>

                                <p>
                                    <strong>Mobile :</strong>{" "}
                                    {application.job.farmer.mobile}
                                </p>

                                <div className="mt-5">

                                    <span className="bg-green-600 text-white px-4 py-2 rounded-full">
                                        Completed
                                    </span>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default WorkHistory;