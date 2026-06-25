import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { laborLogin } from "../services/authService";

function LaborLogin() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({

        mobile: "",
        password: ""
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
            const res = await laborLogin(formData);

            console.log("Response:", res);
            console.log("Labor:", res.labor);
            console.log("Name:", res.labor?.name);
            console.log("Login Response:", res);
            localStorage.setItem("token", res.token);
            localStorage.setItem("role", "labor");
            localStorage.setItem("name", res.labor.name);

            alert("Login Successful");
            navigate("/labor-dashboard");
        } catch (error) {
            alert(error.response?.data?.message || "Login Failed");
        }
    };
    return (
        <div className="min-h-screen bg-blue-100 flex justify-center items-center">
            <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
                <h1 className="text-3xl font-bold text-blue-700 text-center mb-6">
                    Labor Login
                </h1>
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5">
                    <input
                        type="text"
                        name="mobile"
                        placeholder="Mobile Number"
                        value={formData.mobile}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full border p-3 rounded-lg"
                        required
                    />
                    <button
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default LaborLogin;