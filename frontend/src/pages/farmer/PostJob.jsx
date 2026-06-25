import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createJob } from "../../services/jobService";

function PostJob() {
  const navigate = useNavigate();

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

const handleSubmit = async (e) => {

    e.preventDefault();

    try {
        const res = await createJob(formData);
        alert(res.message);
        setFormData({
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
        navigate("/farmer/my-jobs");
    } catch (error) {
        console.log(error);
        alert(
            error.response?.data?.message ||
            "Failed to post job"
        );
    }
};

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <div className="bg-green-700 text-white shadow">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold">
            🌾 Post New Job
          </h1>
          <button
            onClick={() => navigate("/farmer-dashboard")}
            className="bg-white text-green-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200"
          >
            Back
          </button>

        </div>
      </div>
      <div className="max-w-4xl mx-auto mt-8 bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-green-700 mb-8 text-center">
          Create Job
        </h2>
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="font-semibold">
                Crop Name
              </label>
              <input
                type="text"
                name="cropType"
                value={formData.cropType}
                onChange={handleChange}
                placeholder="Sugarcane"
                className="w-full border rounded-lg p-3 mt-2"
                required
              />
            </div>
            <div>
              <label className="font-semibold">
                Work Type
              </label>
              <select
                name="workType"
                value={formData.workType}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mt-2"
                required
              >
                <option value="">Select</option>
                <option>Harvesting</option>
                <option>Sowing</option>
                <option>Weeding</option>
                <option>Sugarcane Cutting</option>
                <option>Tractor Driver</option>
                <option>Sprayer Operator</option>
              </select>

            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="font-semibold">
                Workers Needed
              </label>
              <input
                type="number"
                name="workersRequired"
                value={formData.workersRequired}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mt-2"
                required
              />
            </div>
            <div>
              <label className="font-semibold">
                Wage Per Day (₹)
              </label>
              <input
                type="number"
                name="wagePerDay"
                value={formData.wagePerDay}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 mt-2"
                required
              />
            </div>
          </div>
          <div>
            <label className="font-semibold">
              Work Date
            </label>
            <input
              type="date"
              name="workDate"
              value={formData.workDate}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 mt-2"
              required
            />
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <input
              type="text"
              name="village"
              placeholder="Village"
              value={formData.village}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />
            <input
              type="text"
              name="taluka"
              placeholder="Taluka"
              value={formData.taluka}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              type="text"
              name="district"
              placeholder="District"
              value={formData.district}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

          </div>
          <div>
            <label className="font-semibold">
              Description
            </label>
            <textarea
              rows="4"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write job details..."
              className="w-full border rounded-lg p-3 mt-2"
            />

          </div>
          <button
            className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-lg text-lg font-semibold"
          >
            📢 Post Job
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;