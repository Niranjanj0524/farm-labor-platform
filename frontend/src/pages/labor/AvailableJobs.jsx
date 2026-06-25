import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getAvailableJobs,
    applyJob
} from "../../services/applicationService";

function AvailableJobs() {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] =useState(true);

    // Search & Filter States
    const [search, setSearch] = useState("");
    const [cropType, setCropType] = useState("");
    const [village, setVillage] = useState("");
    const [minWage, setMinWage] = useState("");
    const [sort, setSort] = useState("");

    useEffect(() => {
        fetchJobs();
    }, [search, cropType, village, minWage, sort]);

    const fetchJobs = async () => {

        try {

            setLoading(true);

            const res = await getAvailableJobs({
                search,
                cropType,
                village,
                minWage,
                sort
            });

            setJobs(res.jobs);

        } catch (error) {

            console.log(error);
            alert("Unable to load jobs");

        } finally {

            setLoading(false);

        }

    };

    const handleApply = async (jobId) => {

        try {

            const res = await applyJob(jobId);

            alert(res.message);

            fetchJobs();

        } catch (error) {

            console.log(error.response?.data);

            alert(
                error.response?.data?.message ||
                "Application Failed"
            );

        }

    };

    return (

        <div className="min-h-screen bg-gray-100">

            {/* Navbar */}

            <div className="bg-blue-700 text-white shadow">

                <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

                    <h1 className="text-2xl font-bold">
                        🌾 Available Jobs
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

                {/* Search & Filters */}

                <div className="bg-white rounded-xl shadow-lg p-6 mb-6">

                    <div className="grid md:grid-cols-5 gap-4">

                        <input
                            type="text"
                            placeholder="Search Crop/Village"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border rounded-lg p-3"
                        />

                        <input
                            type="text"
                            placeholder="Crop Type"
                            value={cropType}
                            onChange={(e) => setCropType(e.target.value)}
                            className="border rounded-lg p-3"
                        />

                        <input
                            type="text"
                            placeholder="Village"
                            value={village}
                            onChange={(e) => setVillage(e.target.value)}
                            className="border rounded-lg p-3"
                        />

                        <input
                            type="number"
                            placeholder="Minimum Wage"
                            value={minWage}
                            onChange={(e) => setMinWage(e.target.value)}
                            className="border rounded-lg p-3"
                        />

                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="border rounded-lg p-3"
                        >

                            <option value="">Latest</option>
                            <option value="high">Highest Wage</option>
                            <option value="low">Lowest Wage</option>
                            <option value="date">Work Date</option>

                        </select>

                    </div>

                </div>

                {/* Jobs */}

                {loading ? (

                    <div className="text-center text-xl">
                        Loading...
                    </div>

                ) : jobs.length === 0 ? (

                    <div className="bg-white rounded-xl shadow p-8 text-center text-gray-600">

                        No Jobs Available

                    </div>

                ) : (

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {jobs.map((job) => {

                            const today = new Date();
                            today.setHours(0, 0, 0, 0);

                            const workDate = new Date(job.workDate);
                            workDate.setHours(0, 0, 0, 0);

                            const isExpired = workDate < today;
                            const isFull =
                                job.acceptedWorkers >= job.workersRequired;

                            return (

                                <div
                                    key={job._id}
                                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
                                >

                                    <h2 className="text-2xl font-bold text-blue-700">

                                        {job.cropType}

                                    </h2>

                                    <p className="mt-3">
                                        <strong>Work :</strong> {job.workType}
                                    </p>

                                    <p>
                                        <strong>Workers :</strong> {job.workersRequired}
                                    </p>

                                    <p>
                                        <strong>Accepted :</strong> {job.acceptedWorkers}
                                    </p>

                                    <p>
                                        <strong>Remaining :</strong>{" "}
                                        {job.workersRequired - job.acceptedWorkers}
                                    </p>

                                    <p>
                                        <strong>Wage :</strong> ₹ {job.wagePerDay}/day
                                    </p>

                                    <p>
                                        <strong>Date :</strong>{" "}
                                        {new Date(job.workDate).toLocaleDateString()}
                                    </p>

                                    <p>
                                        <strong>Village :</strong> {job.village}
                                    </p>

                                    <p>
                                        <strong>Taluka :</strong> {job.taluka}
                                    </p>

                                    <p>
                                        <strong>District :</strong> {job.district}
                                    </p>

                                    <p className="mt-2 text-gray-600">
                                        {job.description}
                                    </p>

                                    {isExpired ? (

                                        <button
                                            disabled
                                            className="w-full mt-5 bg-red-600 text-white py-3 rounded-lg cursor-not-allowed"
                                        >
                                            Job Expired
                                        </button>

                                    ) : isFull ? (

                                        <button
                                            disabled
                                            className="w-full mt-5 bg-gray-500 text-white py-3 rounded-lg cursor-not-allowed"
                                        >
                                            Job Full
                                        </button>

                                    ) : (

                                        <button
                                            onClick={() => handleApply(job._id)}
                                            className="w-full mt-5 bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg"
                                        >
                                            Apply Now
                                        </button>

                                    )}

                                </div>

                            );

                        })}

                    </div>

                )}

            </div>

        </div>

    );

}

export default AvailableJobs;