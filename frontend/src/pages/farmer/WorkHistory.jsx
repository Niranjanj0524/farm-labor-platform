import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getWorkHistory } from "../../services/jobService";
import { addRating } from "../../services/ratingService";

function WorkHistory() {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);

    const [selectedApplication, setSelectedApplication] = useState(null);

    const [stars, setStars] = useState(5);

    const [review, setReview] = useState("");

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {

            const res = await getWorkHistory();

            setJobs(res.jobs);

        } catch (error) {

            console.log(error);

            alert("Unable to load work history");

        }
    };

    // Step 6.5 will replace this function
    const submitRating = async () => {
        try {
            await addRating({
                labor: selectedApplication.labor._id,
                job:
                    typeof selectedApplication.job === "object"
                        ? selectedApplication.job._id
                        : selectedApplication.job,
                stars,
                review,
            });

            alert("Rating submitted successfully");

            setSelectedApplication(null);
            setStars(5);
            setReview("");

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to submit rating");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Navbar */}

            <div className="bg-green-700 text-white shadow">

                <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

                    <h1 className="text-2xl font-bold">
                        📜 Work History
                    </h1>

                    <button
                        onClick={() => navigate("/farmer-dashboard")}
                        className="bg-white text-green-700 px-4 py-2 rounded-lg"
                    >
                        Dashboard
                    </button>

                </div>

            </div>

            <div className="max-w-7xl mx-auto p-6">

                {jobs.length === 0 ? (

                    <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
                        No Completed Jobs
                    </div>

                ) : (

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {jobs.map((job) => (

                            <div
                                key={job._id}
                                className="bg-white rounded-xl shadow-lg p-6"
                            >

                                <h2 className="text-2xl font-bold text-green-700">
                                    {job.cropType}
                                </h2>

                                <p>
                                    <strong>Work :</strong> {job.workType}
                                </p>

                                <p>
                                    <strong>Date :</strong>{" "}
                                    {new Date(job.workDate).toLocaleDateString()}
                                </p>

                                <p>
                                    <strong>Workers :</strong>{" "}
                                    {job.acceptedWorkers}/{job.workersRequired}
                                </p>

                                <p>
                                    <strong>Village :</strong> {job.village}
                                </p>

                                <p>
                                    <strong>Wage :</strong> ₹ {job.wagePerDay}
                                </p>

                                <div className="mt-4">

                                    <span className="bg-green-600 text-white px-4 py-2 rounded-full">
                                        Completed
                                    </span>

                                </div>

                                {/* Hired Labor */}

                                <div className="mt-6">

                                    <h3 className="font-bold mb-2">
                                        Hired Labor
                                    </h3>

                                    {job.applications?.length > 0 ? (

                                        job.applications.map((application) => (

                                            <div
                                                key={application._id}
                                                className="flex justify-between items-center border rounded-lg p-3 mb-3"
                                            >

                                                <div>

                                                    <p className="font-semibold">
                                                        {application.labor.name}
                                                    </p>

                                                    <p className="text-sm text-gray-500">
                                                        {application.labor.mobile}
                                                    </p>

                                                </div>

                                                <button
                                                    onClick={() =>
                                                        setSelectedApplication(application)
                                                    }
                                                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg"
                                                >
                                                    ⭐ Rate
                                                </button>

                                            </div>

                                        ))

                                    ) : (

                                        <p className="text-gray-500">
                                            No hired workers
                                        </p>

                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

            {/* Rating Modal */}

            {selectedApplication && (

                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">

                    <div className="bg-white rounded-xl shadow-xl p-6 w-[400px]">

                        <h2 className="text-2xl font-bold text-center mb-5">
                            ⭐ Rate Labor
                        </h2>

                        <div className="mb-4">

                            <p className="font-semibold">
                                {selectedApplication.labor.name}
                            </p>

                            <p className="text-sm text-gray-500">
                                {selectedApplication.labor.mobile}
                            </p>

                        </div>

                        <label className="font-semibold">
                            Rating
                        </label>

                        <select
                            value={stars}
                            onChange={(e) => setStars(Number(e.target.value))}
                            className="w-full border rounded-lg p-2 mt-2 mb-4"
                        >
                            <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
                            <option value={4}>⭐⭐⭐⭐ (4)</option>
                            <option value={3}>⭐⭐⭐ (3)</option>
                            <option value={2}>⭐⭐ (2)</option>
                            <option value={1}>⭐ (1)</option>
                        </select>

                        <label className="font-semibold">
                            Review
                        </label>

                        <textarea
                            rows="4"
                            value={review}
                            onChange={(e) => setReview(e.target.value)}
                            placeholder="Write your review..."
                            className="w-full border rounded-lg p-2 mt-2"
                        />

                        <div className="flex justify-end gap-3 mt-6">

                            <button
                                onClick={() => {

                                    setSelectedApplication(null);

                                    setStars(5);

                                    setReview("");

                                }}
                                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={submitRating}
                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                            >
                                Submit
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default WorkHistory;