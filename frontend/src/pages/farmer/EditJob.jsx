import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getJobById, updateJob } from "../../services/jobService";

function EditJob() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({

        cropType: "",

        workType: "",

        workersRequired: "",

        wagePerDay: "",

        workDate: "",

        village: "",

        taluka: "",

        district: "",

        description: ""

    });

    useEffect(() => {

        fetchJob();

    }, []);

    const fetchJob = async () => {

        try {

            const res = await getJobById(id);

            setFormData({

                cropType: res.job.cropType,

                workType: res.job.workType,

                workersRequired: res.job.workersRequired,

                wagePerDay: res.job.wagePerDay,

                workDate: res.job.workDate.substring(0, 10),

                village: res.job.village,

                taluka: res.job.taluka,

                district: res.job.district,

                description: res.job.description || ""

            });

        } catch (error) {

            console.log(error);

            alert("Unable to load job.");

        } finally {

            setLoading(false);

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

            const res = await updateJob(id, formData);

            alert(res.message);

            navigate("/farmer/my-jobs");

        } catch (error) {

            alert(error.response?.data?.message || "Update Failed");

        }

    };

    if (loading) {

        return (

            <div className="min-h-screen flex justify-center items-center">

                <h1 className="text-3xl font-bold text-green-700">

                    Loading...

                </h1>

            </div>

        );

    }

    return (

        <div className="min-h-screen bg-gray-100">

            <div className="bg-green-700 text-white shadow">

                <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

                    <h1 className="text-2xl font-bold">

                        ✏ Edit Job

                    </h1>

                    <button

                        onClick={() => navigate("/farmer/my-jobs")}

                        className="bg-white text-green-700 px-4 py-2 rounded-lg"

                    >

                        Back

                    </button>

                </div>

            </div>

            <div className="max-w-4xl mx-auto bg-white mt-8 rounded-xl shadow-lg p-8">

                <form

                    onSubmit={handleSubmit}

                    className="space-y-5"

                >

                    <input

                        type="text"

                        name="cropType"

                        value={formData.cropType}

                        onChange={handleChange}

                        placeholder="Crop Name"

                        className="w-full border rounded-lg p-3"

                        required

                    />

                    <input

                        type="text"

                        name="workType"

                        value={formData.workType}

                        onChange={handleChange}

                        placeholder="Work Type"

                        className="w-full border rounded-lg p-3"

                        required

                    />

                    <input

                        type="number"

                        name="workersRequired"

                        value={formData.workersRequired}

                        onChange={handleChange}

                        placeholder="Workers Required"

                        className="w-full border rounded-lg p-3"

                        required

                    />

                    <input

                        type="number"

                        name="wagePerDay"

                        value={formData.wagePerDay}

                        onChange={handleChange}

                        placeholder="Wage Per Day"

                        className="w-full border rounded-lg p-3"

                        required

                    />

                    <input

                        type="date"

                        name="workDate"

                        value={formData.workDate}

                        onChange={handleChange}

                        className="w-full border rounded-lg p-3"

                        required

                    />

                    <input

                        type="text"

                        name="village"

                        value={formData.village}

                        onChange={handleChange}

                        placeholder="Village"

                        className="w-full border rounded-lg p-3"

                        required

                    />

                    <input

                        type="text"

                        name="taluka"

                        value={formData.taluka}

                        onChange={handleChange}

                        placeholder="Taluka"

                        className="w-full border rounded-lg p-3"

                        required

                    />

                    <input

                        type="text"

                        name="district"

                        value={formData.district}

                        onChange={handleChange}

                        placeholder="District"

                        className="w-full border rounded-lg p-3"

                        required

                    />

                    <textarea

                        rows="4"

                        name="description"

                        value={formData.description}

                        onChange={handleChange}

                        placeholder="Description"

                        className="w-full border rounded-lg p-3"

                    />

                    <button

                        className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-lg text-lg"

                    >

                        Update Job

                    </button>

                </form>

            </div>

        </div>

    );

}

export default EditJob;