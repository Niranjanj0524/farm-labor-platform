import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getLaborProfile,
    updateLaborProfile,
} from "../../services/laborService";

function EditLaborProfile() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        village: "",
        taluka: "",
        district: "",
        skill: "",
        experience: ""
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const res = await getLaborProfile();

            setFormData({
                name: res.labor.name || "",
                mobile: res.labor.mobile || "",
                village: res.labor.village || "",
                taluka: res.labor.taluka || "",
                district: res.labor.district || "",
                skill: res.labor.skill || "",
                experience: res.labor.experience || ""
            });

        } catch (error) {
            console.log(error);
            alert("Unable to load profile");
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const res = await updateLaborProfile(formData);

            alert(res.message);

            navigate("/labor-profile");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Update Failed"
            );
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            <div className="bg-blue-700 text-white shadow">
                <div className="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">

                    <h1 className="text-2xl font-bold">
                        ✏ Edit Labor Profile
                    </h1>

                    <button
                        onClick={() => navigate("/labor-profile")}
                        className="bg-white text-blue-700 px-4 py-2 rounded-lg"
                    >
                        Back
                    </button>

                </div>
            </div>

            <div className="max-w-4xl mx-auto mt-8 bg-white rounded-xl shadow p-8">

                <form
                    onSubmit={handleSubmit}
                    className="grid md:grid-cols-2 gap-6"
                >

                    <div>
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 mt-2"
                        />
                    </div>

                    <div>
                        <label>Mobile</label>
                        <input
                            type="text"
                            name="mobile"
                            value={formData.mobile}
                            readOnly
                            className="w-full border rounded-lg p-3 mt-2 bg-gray-100"
                        />
                    </div>

                    <div>
                        <label>Village</label>
                        <input
                            type="text"
                            name="village"
                            value={formData.village}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 mt-2"
                        />
                    </div>

                    <div>
                        <label>Taluka</label>
                        <input
                            type="text"
                            name="taluka"
                            value={formData.taluka}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 mt-2"
                        />
                    </div>

                    <div>
                        <label>District</label>
                        <input
                            type="text"
                            name="district"
                            value={formData.district}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 mt-2"
                        />
                    </div>

                    <div>
                        <label>Skill</label>
                        <input
                            type="text"
                            name="skill"
                            value={formData.skill}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 mt-2"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label>Experience (Years)</label>
                        <input
                            type="number"
                            name="experience"
                            value={formData.experience}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 mt-2"
                        />
                    </div>

                    <div className="md:col-span-2 text-center">

                        <button
                            type="submit"
                            className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg"
                        >
                            Update Profile
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditLaborProfile;