import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    getFarmerProfile,
    updateFarmerProfile
} from "../../services/farmerService";

function EditFarmerProfile() {

    const navigate = useNavigate();

    const [farmer, setFarmer] = useState({
        name: "",
        mobile: "",
        village: "",
        taluka: "",
        district: "",
        farmSize: "",
        cropType: ""
    });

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

    const handleChange = (e) => {
        setFarmer({
            ...farmer,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await updateFarmerProfile(farmer);

            alert("Profile Updated Successfully");

            navigate("/farmer/profile");

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Update Failed");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            <div className="bg-green-700 text-white shadow">
                <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
                    <h1 className="text-2xl font-bold">
                        ✏ Edit Profile
                    </h1>

                    <button
                        onClick={() => navigate("/farmer/profile")}
                        className="bg-white text-green-700 px-4 py-2 rounded-lg"
                    >
                        Back
                    </button>
                </div>
            </div>

            <div className="max-w-4xl mx-auto mt-8">

                <form
                    onSubmit={handleSubmit}
                    className="bg-white shadow-lg rounded-xl p-8"
                >

                    <div className="grid md:grid-cols-2 gap-6">

                        <div>
                            <label className="font-semibold">
                                Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={farmer.name}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3 mt-2"
                                required
                            />
                        </div>

                        <div>
                            <label className="font-semibold">
                                Mobile
                            </label>

                            <input
                                type="text"
                                value={farmer.mobile}
                                readOnly
                                className="w-full border rounded-lg p-3 mt-2 bg-gray-100"
                            />
                        </div>

                        <div>
                            <label className="font-semibold">
                                Village
                            </label>

                            <input
                                type="text"
                                name="village"
                                value={farmer.village}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3 mt-2"
                            />
                        </div>

                        <div>
                            <label className="font-semibold">
                                Taluka
                            </label>

                            <input
                                type="text"
                                name="taluka"
                                value={farmer.taluka}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3 mt-2"
                            />
                        </div>

                        <div>
                            <label className="font-semibold">
                                District
                            </label>

                            <input
                                type="text"
                                name="district"
                                value={farmer.district}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3 mt-2"
                            />
                        </div>

                        <div>
                            <label className="font-semibold">
                                Farm Size
                            </label>

                            <input
                                type="text"
                                name="farmSize"
                                value={farmer.farmSize}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3 mt-2"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="font-semibold">
                                Crop Type
                            </label>

                            <input
                                type="text"
                                name="cropType"
                                value={farmer.cropType}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3 mt-2"
                            />
                        </div>

                    </div>

                    <div className="mt-8 flex justify-center gap-4">

                        <button
                            type="submit"
                            className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-lg"
                        >
                            Save Changes
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/farmer/profile")}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg"
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditFarmerProfile;