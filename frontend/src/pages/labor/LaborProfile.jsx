import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLaborProfile } from "../../services/laborService";

function LaborProfile() {
    const navigate = useNavigate();

    const [labor, setLabor] = useState({
        name: "",
        mobile: "",
        age: "",
        gender: "",
        village: "",
        taluka: "",
        district: "",
        skill: "",
        experience: "",
        availability: ""
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const response = await getLaborProfile();

            if (response.success) {
                setLabor(response.labor);
            }
        } catch (error) {
            console.error(error);
            alert("Unable to load labor profile");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Navbar */}
            <div className="bg-blue-700 text-white shadow">
                <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
                    <h1 className="text-2xl font-bold">
                        👷 Labor Profile
                    </h1>

                    <button
                        onClick={() => navigate("/labor-dashboard")}
                        className="bg-white text-blue-700 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100"
                    >
                        Dashboard
                    </button>
                </div>
            </div>

            {/* Profile Card */}
            <div className="max-w-5xl mx-auto py-10 px-4">

                <div className="bg-white rounded-xl shadow-lg overflow-hidden">

                    {/* Header */}
                    <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white text-center py-8">
                        <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center text-5xl mx-auto mb-4">
                            👷
                        </div>

                        <h2 className="text-3xl font-bold">
                            {labor.name}
                        </h2>

                        <p className="mt-2 text-lg">
                            Agricultural Labor
                        </p>
                    </div>

                    {/* Details */}
                    <div className="grid md:grid-cols-2 gap-6 p-8">

                        <ProfileField title="Full Name" value={labor.name} />

                        <ProfileField title="Mobile Number" value={labor.mobile} />

                        <ProfileField title="Age" value={labor.age} />

                        <ProfileField title="Gender" value={labor.gender} />

                        <ProfileField title="Village" value={labor.village} />

                        <ProfileField title="Taluka" value={labor.taluka} />

                        <ProfileField title="District" value={labor.district} />

                        <ProfileField title="Skill" value={labor.skill} />

                        <ProfileField title="Experience" value={labor.experience} />

                        <ProfileField title="Availability" value={labor.availability} />

                    </div>

                    {/* Button */}
                    <div className="text-center pb-8">

                        <button
                            onClick={() => navigate("/labor/edit-profile")}
                            className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition"
                        >
                            ✏️ Edit Profile
                        </button>

                    </div>

                </div>
            </div>
        </div>
    );
}

function ProfileField({ title, value }) {
    return (
        <div>
            <label className="block mb-2 font-semibold text-gray-700">
                {title}
            </label>

            <input
                type="text"
                value={value || ""}
                readOnly
                className="w-full border rounded-lg p-3 bg-gray-100"
            />
        </div>
    );
}

export default LaborProfile;
