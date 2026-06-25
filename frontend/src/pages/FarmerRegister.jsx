import { useState } from "react";
import { registerFarmer } from "../services/farmerService";

function FarmerRegister() {
    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        password: "",
        village: "",
        taluka: "",
        district: "",
        farmSize: "",
        cropType: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await registerFarmer(formData);

            alert("Farmer Registered Successfully!");

            setFormData({
                name: "",
                mobile: "",
                password: "",
                village: "",
                taluka: "",
                district: "",
                farmSize: "",
                cropType: "",
            });

        } catch (error) {
            console.log(error);
            alert(
                error.response?.data?.message || "Registration Failed"
            );
        }
    };

    return (
        <div className="max-w-xl mx-auto mt-10 p-10 shadow-lg rounded-lg bg-white">

            <h2 className="text-3xl font-bold text-center mb-6">
                Farmer Registration
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                    required
                />

                <input
                    type="text"
                    name="mobile"
                    placeholder="Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                    required
                />

                <input
                    type="text"
                    name="village"
                    placeholder="Village"
                    value={formData.village}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                />

                <input
                    type="text"
                    name="taluka"
                    placeholder="Taluka"
                    value={formData.taluka}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                />

                <input
                    type="text"
                    name="district"
                    placeholder="District"
                    value={formData.district}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                />

                <input
                    type="number"
                    name="farmSize"
                    placeholder="Farm Size (Acres)"
                    value={formData.farmSize}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                />

                <input
                    type="text"
                    name="cropType"
                    placeholder="Crop Type"
                    value={formData.cropType}
                    onChange={handleChange}
                    className="w-full border p-3 rounded"
                />

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700"
                >
                    Register
                </button>

            </form>

        </div>
    );
}

export default FarmerRegister;