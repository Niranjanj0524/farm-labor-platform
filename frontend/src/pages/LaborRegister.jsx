import { useState } from "react";
import { registerLabor } from "../services/laborService";

function LaborRegister() {

    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        password: "",
        age: "",
        gender: "",
        village: "",
        taluka: "",
        district: "",
        skill: "",
        experience: "",
        availability: true,
    });

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await registerLabor(formData);

            alert(res.message);

            setFormData({
                name: "",
                mobile: "",
                password: "",
                age: "",
                gender: "",
                village: "",
                taluka: "",
                district: "",
                skill: "",
                experience: "",
                availability: true,
            });

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Registration Failed"
            );

        }

    };

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center">

            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-xl">

                <h2 className="text-3xl font-bold text-center text-green-700 mb-6">
                    Labor Registration
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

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
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                        required
                    />

                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                        required
                    >
                        <option value="">Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>

                    <input
                        type="text"
                        name="village"
                        placeholder="Village"
                        value={formData.village}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                        required
                    />

                    <input
                        type="text"
                        name="taluka"
                        placeholder="Taluka"
                        value={formData.taluka}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                        required
                    />

                    <input
                        type="text"
                        name="district"
                        placeholder="District"
                        value={formData.district}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                        required
                    />

                    <select
                        name="skill"
                        value={formData.skill}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                        required
                    >
                        <option value="">Select Skill</option>
                        <option>Harvesting</option>
                        <option>Sowing</option>
                        <option>Weeding</option>
                        <option>Sugarcane Cutting</option>
                        <option>Tractor Driver</option>
                        <option>Sprayer Operator</option>
                    </select>

                    <select
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        className="w-full border p-3 rounded"
                        required
                    >
                        <option value="">Select Experience</option>
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Expert</option>
                    </select>

                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            name="availability"
                            checked={formData.availability}
                            onChange={handleChange}
                        />
                        Available for Work
                    </label>

                    <button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded"
                    >
                        Register
                    </button>

                </form>

            </div>

        </div>

    );

}

export default LaborRegister;
