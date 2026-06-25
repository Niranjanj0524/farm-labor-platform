import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getFarmerProfile } from "../../services/farmerService";

function FarmerProfile() {

    const navigate = useNavigate();

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const res = await getFarmerProfile();
            setFarmer(res.farmer);
        } catch (error) {
            console.log(error);
            alert("Unable to load profile");
        }
    };

    const [farmer, setFarmer] = useState({
        name: "",
        mobile: "",
        village: "",
        taluka: "",
        district: "",
        farmSize: "",
        cropType: ""
    });

    return (

        <div className="min-h-screen bg-gray-100">

            {/* Navbar */}
            <div className="bg-green-700 text-white shadow">
                <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
                    <h1 className="text-2xl font-bold">
                        👤 Farmer Profile
                    </h1>
                    <button
                        onClick={() => navigate("/farmer-dashboard")}
                        className="bg-white text-green-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200"
                    >
                        Dashboard
                    </button>
                </div>
            </div>
            <div className="max-w-5xl mx-auto p-8">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-green-600 to-green-400 p-8 text-white text-center">
                        <div className="w-28 h-28 rounded-full bg-white text-green-700 flex items-center justify-center text-5xl mx-auto mb-4">
                            👨‍🌾
                        </div>
                        <h2 className="text-3xl font-bold">
                            {farmer.name}
                        </h2>
                        <p className="mt-2">
                            Farmer
                        </p>
                    </div>
                    {/* Details */}
                    <div className="grid md:grid-cols-2 gap-6 p-8">
                        <div>
                            <label className="font-semibold text-gray-600">
                                Full Name
                            </label>
                            <input
                                value={farmer.name}
                                readOnly
                                className="w-full border rounded-lg p-3 mt-2 bg-gray-100"
                            />
                        </div>
                        <div>
                            <label className="font-semibold text-gray-600">
                                Mobile Number
                            </label>
                            <input
                                value={farmer.mobile}
                                readOnly
                                className="w-full border rounded-lg p-3 mt-2 bg-gray-100"
                            />
                        </div>
                        <div>
                            <label className="font-semibold text-gray-600">
                                Village
                            </label>
                            <input
                                value={farmer.village}
                                readOnly
                                className="w-full border rounded-lg p-3 mt-2 bg-gray-100"
                            />
                        </div>
                        <div>
                            <label className="font-semibold text-gray-600">
                                Taluka
                            </label>
                            <input
                                value={farmer.taluka}
                                readOnly
                                className="w-full border rounded-lg p-3 mt-2 bg-gray-100"
                            />
                        </div>
                        <div>
                            <label className="font-semibold text-gray-600">
                                District
                            </label>
                            <input
                                value={farmer.district}
                                readOnly
                                className="w-full border rounded-lg p-3 mt-2 bg-gray-100"
                            />
                        </div>
                        <div>
                            <label className="font-semibold text-gray-600">
                                Farm Size
                            </label>

                            <input
                                value={farmer.farmSize}
                                readOnly
                                className="w-full border rounded-lg p-3 mt-2 bg-gray-100"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="font-semibold text-gray-600">
                                Crop Type
                            </label>
                            <input
                                value={farmer.cropType}
                                readOnly
                                className="w-full border rounded-lg p-3 mt-2 bg-gray-100"
                            />
                        </div>
                    </div>
                    {/* Button */}

                    <div className="p-6 text-center">
                        <button
                            onClick={() => navigate("/farmer/edit-profile")}
                            className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-lg font-semibold"
                        >
                            ✏ Edit Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FarmerProfile;