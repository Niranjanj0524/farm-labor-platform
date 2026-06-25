import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { changeFarmerPassword } from "../../services/farmerService";

function FarmerSettings() {
    const navigate = useNavigate();
    const [language, setLanguage] = useState("English");
    const [notifications, setNotifications] = useState(true);

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const handlePasswordChange = (e) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdatePassword = async () => {

        if (
            !passwordData.currentPassword ||
            !passwordData.newPassword ||
            !passwordData.confirmPassword
        ) {
            return alert("Please fill all fields");
        }

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            return alert("Passwords do not match");
        }

        try {

            const res = await changeFarmerPassword({
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword
            });

            alert(res.message);

            setPasswordData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to change password"
            );

        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/");
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Navbar */}

            <div className="bg-green-700 text-white shadow">
                <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
                    <h1 className="text-2xl font-bold">
                        ⚙️ Farmer Settings
                    </h1>
                    <button
                        onClick={() => navigate("/farmer-dashboard")}
                        className="bg-white text-green-700 px-4 py-2 rounded-lg hover:bg-gray-200"
                    >
                        Dashboard
                    </button>
                </div>
            </div>
            <div className="max-w-3xl mx-auto mt-8 bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-green-700 mb-8">
                    Settings
                </h2>
                {/* Change Password */}
                <div className="mb-8">
                    <h3 className="text-xl font-semibold mb-4">
                        🔒 Change Password
                    </h3>
                    <input
                        name="currentPassword"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        type="password"
                        placeholder="Current Password"
                        className="w-full border rounded-lg p-3 mb-3"
                    />
                    <input
                        type="password"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        placeholder="New Password"
                        className="w-full border rounded-lg p-3 mb-3"
                    />
                    <input
                        type="password"
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        placeholder="Confirm Password"
                        className="w-full border rounded-lg p-3 mb-3"
                    />
                    <button
                        onClick={handleUpdatePassword}
                        className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
                    >
                        Update Password
                    </button>
                </div>
                {/* Language */}
                <div className="mb-8">
                    <h3 className="text-xl font-semibold mb-4">
                        🌐 Language
                    </h3>
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full border rounded-lg p-3"
                    >
                        <option>English</option>
                        <option>Marathi</option>
                    </select>
                </div>
                {/* Notifications */}
                <div className="mb-8 flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-semibold">
                            🔔 Notifications
                        </h3>
                        <p className="text-gray-500">
                            Receive job updates
                        </p>
                    </div>
                    <input
                        type="checkbox"
                        checked={notifications}
                        onChange={() => setNotifications(!notifications)}
                        className="w-6 h-6"
                    />
                </div>
                {/* Logout */}
                <div className="border-t pt-8">
                    <button
                        onClick={handleLogout}
                        className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg text-lg font-semibold"
                    >
                        🚪 Logout
                    </button>
                </div>
            </div>
        </div>
    );
}

export default FarmerSettings;