import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import { getLaborDashboardStats } from "../../services/applicationService";
const name = localStorage.getItem("name");

function LaborDashboard() {

    const navigate = useNavigate();

    const [stats, setStats] = useState({
        appliedJobs: 0,
        availableJobs: 0,
        completedJobs: 0,
        rating: 0,
    });
    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        const data = await getLaborDashboardStats();
        setStats(data);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/");
    };

    return (

        <div className="min-h-screen bg-gray-100">
            {/* Navbar */}
            <nav className="bg-blue-700 text-white shadow">
                <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
                    <h1 className="text-2xl font-bold">
                        👷 Labor Dashboard
                    </h1>
                    <button
                        onClick={handleLogout}
                        className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
                    >
                        Logout
                    </button>
                </div>
            </nav>
            <div className="max-w-7xl mx-auto p-6">
                {/* Welcome */}
                <div className="bg-gradient-to-r from-blue-700 to-blue-400 rounded-2xl text-white p-8 shadow-lg">
                    <h2 className="text-4xl font-bold">
                        Welcome, {name} 👋
                    </h2>
                    <p className="mt-3 text-lg">
                        Find jobs and manage your applications easily.
                    </p>
                </div>
                {/* Statistics */}
                <div className="grid md:grid-cols-4 gap-6 mt-8">
                    <div className="bg-white rounded-xl shadow p-6 text-center">
                        <div className="text-5xl">💼</div>
                        <h2 className="text-3xl font-bold text-blue-600 mt-3">
                            {stats.availableJobs}
                        </h2>
                        <p>Available Jobs</p>
                    </div>
                    <div className="bg-white rounded-xl shadow p-6 text-center">
                        <div className="text-5xl">📄</div>
                        <h2 className="text-3xl font-bold text-green-600 mt-3">
                            {stats.appliedJobs}
                        </h2>
                        <p>Applied Jobs</p>
                    </div>
                    <div className="bg-white rounded-xl shadow p-6 text-center">
                        <div className="text-5xl">⭐</div>
                        <h2 className="text-3xl font-bold text-yellow-500 mt-3">
                            {stats.rating}
                        </h2>
                        <p>Rating</p>
                    </div>
                    <div className="bg-white rounded-xl shadow p-6 text-center">
                        <div className="text-5xl">✅</div>
                        <h2 className="text-3xl font-bold text-purple-600 mt-3">
                            {stats.completedJobs}
                        </h2>
                        <p>Completed Jobs</p>
                    </div>
                </div>
                {/* Quick Actions */}
                <div className="mt-10">
                    <h2 className="text-2xl font-bold mb-5">
                        Quick Actions
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <Link
                            to="/labor/available-jobs"
                            className="bg-blue-600 hover:bg-blue-700 rounded-xl text-white p-6 text-center"
                        >
                            <div className="text-5xl">💼</div>
                            <h3 className="mt-3 font-semibold">
                                Available Jobs
                            </h3>
                        </Link>
                        <Link
                            to="/labor/applied-jobs"
                            className="bg-green-600 hover:bg-green-700 rounded-xl text-white p-6 text-center"
                        >
                            <div className="text-5xl">📄</div>
                            <h3 className="mt-3 font-semibold">
                                Applied Jobs
                            </h3>
                        </Link>
                        <Link
                            to="/labor-profile"
                            className="bg-purple-600 hover:bg-purple-700 rounded-xl text-white p-6 text-center"
                        >
                            <div className="text-5xl">👤</div>
                            <h3 className="mt-3 font-semibold">
                                Profile
                            </h3>
                        </Link>
                        <Link
                            to="/labor/settings"
                            className="bg-orange-500 hover:bg-orange-600 rounded-xl text-white p-6 text-center"
                        >
                            <div className="text-5xl">⚙️</div>
                            <h3 className="mt-3 font-semibold">
                                Settings
                            </h3>
                        </Link>
                        <Link
                            to="/labor/work-history"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl p-6 text-center shadow transition"
                        >
                            <div className="text-5xl">📜</div>
                            <h3 className="mt-3 font-semibold text-lg">
                                Work History
                            </h3>
                        </Link>
                        <Link
                            to="/my-ratings"
                            className="bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl p-6 text-center shadow transition"
                        >
                            <div className="text-5xl">⭐</div>
                            <h3 className="mt-3 font-semibold text-lg">
                                My Ratings
                            </h3>
                        </Link>
                    </div>
                </div>
                {/* Recent Activity */}
                <div className="grid lg:grid-cols-2 gap-6 mt-10">
                    <div className="bg-white rounded-xl shadow p-6">
                        <h2 className="text-2xl font-bold mb-4">
                            📈 Recent Activity
                        </h2>
                        <ul className="space-y-3">
                            <li>✅ Applied for Sugarcane Harvesting</li>
                            <li>🌾 Accepted by Farmer</li>
                            <li>💰 Payment Received</li>
                            <li>⭐ Rating Updated</li>
                        </ul>
                    </div>
                    <div className="bg-white rounded-xl shadow p-6 text-center">

                        <h2 className="text-2xl font-bold mb-4">
                            Today's Status
                        </h2>
                        <div className="text-6xl">
                            😊
                        </div>
                        <h3 className="text-3xl font-bold mt-4">
                            Available
                        </h3>
                        <p className="text-gray-600 mt-2">
                            Ready for New Jobs
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LaborDashboard;