import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { changeLaborPassword } from "../../services/laborService";

function LaborSettings() {
    const navigate = useNavigate();

    const [language, setLanguage] = useState("English");
    const [notifications, setNotification] = useState(true);
    const [availability, setAvailability] = useState(true);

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

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/");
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

            const res = await changeLaborPassword({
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
                "Password Update Failed"
            );

        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="bg-blue-700 texy-white shadow">
                <div className="bg-gradient-to-r from-blue-700 to-blue-500 shadow-lg">
                    <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

                        <div>
                            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                                ⚙️ Labor Settings
                            </h1>

                            <p className="text-blue-100 text-sm mt-1">
                                Manage your account settings and preferences
                            </p>
                        </div>

                        <button
                            onClick={() => navigate("/labor-dashboard")}
                            className="bg-white text-blue-700 px-5 py-2 rounded-lg font-semibold shadow hover:bg-blue-50 transition"
                        >
                            ← Dashboard
                        </button>

                    </div>
                </div>
            </div>
            <div className="max-w-3xl mx-auto mt-8 bg-white rounded-xl shadow-lg p-8">

                <h2 className="text-3xl font-bold text-blue-700 mb-8">

                    Settings

                </h2>

                {/* Change Password */}

                <div className="mb-8">

                    <h3 className="text-xl font-semibold mb-4">

                        🔒 Change Password

                    </h3>

                    <input
                        type="password"
                        placeholder="Current Password"
                        name="currentPassword"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        className="w-full border rounded-lg p-3 mb-3"
                    />

                    <input
                        type="password"
                        placeholder="New Password"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        className="w-full border rounded-lg p-3 mb-3"
                    />

                    <input
                        type="password"
                        placeholder="Confirm Password"
                        name="confirmPassword"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        className="w-full border rounded-lg p-3 mb-3"
                    />

                    <button
                        onClick={handleUpdatePassword}
                        className="bg-blue-700 text-white px-6 py-3 rounded-lg"
                    >
                        Update Password
                    </button>

                </div>

                {/* Language */}

                <div className="mb-8">

                    <h3 className="text-xl font-semibold mb-3">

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

                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h3 className="text-xl font-semibold">

                            🔔 Notifications

                        </h3>

                        <p className="text-gray-500">

                            Receive job notifications

                        </p>

                    </div>

                    <input
                        type="checkbox"
                        checked={notifications}
                        onChange={() => setNotifications(!notifications)}
                        className="w-6 h-6"
                    />

                </div>

                {/* Availability */}

                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h3 className="text-xl font-semibold">

                            🟢 Availability

                        </h3>

                        <p className="text-gray-500">

                            Available for work

                        </p>

                    </div>

                    <input
                        type="checkbox"
                        checked={availability}
                        onChange={() => setAvailability(!availability)}
                        className="w-6 h-6"
                    />

                </div>

                <button
                    onClick={handleLogout}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold"
                >

                    Logout

                </button>

            </div>

        </div>
    )
}

export default LaborSettings;