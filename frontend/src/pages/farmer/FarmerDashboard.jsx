import { Link, useNavigate } from "react-router-dom";
const name = localStorage.getItem("name");
import { useEffect, useState } from "react";
import { getDashboardStats } from "../../services/jobService";

function FarmerDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalJobs: 0,
    hiredWorkers: 0,
    pendingJobs: 0,
    completedJobs: 0,
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  useEffect(() => {
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {

      const res = await getDashboardStats();

      setStats({
        totalJobs: res.totalJobs,
        hiredWorkers: res.hiredWorkers,
        pendingJobs: res.pendingJobs,
        completedJobs: res.completedJobs,
      });

    } catch (error) {

      console.log("===== Dashboard Stats Error =====");
      console.log(error);
      console.log(error.stack);

      res.status(500).json({
        success: false,
        message: error.message
      });

    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-green-700 text-white shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold">🌾 Farmer Dashboard</h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6">

        {/* Welcome Card */}
        <div className="bg-gradient-to-r from-green-600 to-green-400 text-white rounded-2xl p-8 shadow-lg">

          <h2 className="text-4xl font-bold">
            Welcome {name} 👋
          </h2>

          <p className="mt-3 text-lg">
            Manage your farm workers and job postings easily.
          </p>

        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-6 mt-8">

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h3 className="text-4xl">📢</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats.totalJobs}</p>
            <p className="text-gray-600">Jobs Posted</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h3 className="text-4xl">👨‍🌾</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">{stats.hiredWorkers}</p>
            <p className="text-gray-600">Workers Hired</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h3 className="text-4xl">⏳</h3>
            <p className="text-3xl font-bold text-yellow-500 mt-2">{stats.pendingJobs}</p>
            <p className="text-gray-600">Pending Jobs</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h3 className="text-4xl">✅</h3>
            <p className="text-3xl font-bold text-purple-600 mt-2">{stats.completedJobs}</p>
            <p className="text-gray-600">Completed Jobs</p>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-5">
            Quick Actions
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">

            <Link
              to="/farmer/post-job"
              className="bg-green-600 hover:bg-green-700 text-white rounded-xl p-6 text-center shadow transition"
            >
              <div className="text-5xl">📢</div>
              <h3 className="mt-3 font-semibold text-lg">
                Post Job
              </h3>
            </Link>

            <Link
              to="/farmer/my-jobs"
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-6 text-center shadow transition"
            >
              <div className="text-5xl">📋</div>
              <h3 className="mt-3 font-semibold text-lg">
                My Jobs
              </h3>
            </Link>

            <Link to="/farmer/applicants"
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl p-6 text-center shadow transition" >
              <div className="text-5xl">👨‍🌾</div> <h3 className="mt-3 font-semibold text-lg"> Applicants </h3>
            </Link>
            <Link
              to="/farmer/profile"
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl p-6 text-center shadow transition"
            >
              <div className="text-5xl">👤</div>
              <h3 className="mt-3 font-semibold text-lg">
                Profile
              </h3>
            </Link>

            <Link
              to="/farmer/settings"
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl p-6 text-center shadow transition"
            >
              <div className="text-5xl">⚙️</div>
              <h3 className="mt-3 font-semibold text-lg">
                Settings
              </h3>
            </Link>
            <Link
              to="/farmer/work-history"
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl p-6 text-center shadow transition"
            >
              <div className="text-5xl">📜</div>

              <h3 className="mt-3 font-semibold text-lg">
                Work History
              </h3>
            </Link>

          </div>

        </div>

        {/* Recent Activity & Weather */}
        <div className="grid lg:grid-cols-2 gap-6 mt-10">

          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-2xl font-bold mb-4">
              📈 Recent Activity
            </h2>

            <ul className="space-y-3">

              <li>✅ Sugarcane harvesting job posted.</li>

              <li>👨‍🌾 4 laborers applied.</li>

              <li>📢 Cotton picking job completed.</li>

              <li>🌱 Farm profile updated.</li>

            </ul>

          </div>

          <div className="bg-white rounded-xl shadow p-6 text-center">

            <h2 className="text-2xl font-bold mb-4">
              🌤 Weather
            </h2>

            <div className="text-6xl">
              ☀️
            </div>

            <h3 className="text-4xl font-bold mt-4">
              31°C
            </h3>

            <p className="text-gray-600 mt-2">
              Sunny
            </p>

            <p className="mt-2">
              Humidity : 52%
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default FarmerDashboard;