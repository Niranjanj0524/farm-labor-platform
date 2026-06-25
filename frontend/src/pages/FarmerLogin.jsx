import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { farmerLogin } from "../services/authService";

function FarmerLogin() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");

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

        setLoading(true);

        setError("");

        try {

            const res = await farmerLogin(formData);

            

            localStorage.setItem("token", res.token);
            localStorage.setItem("role", "farmer");
            localStorage.setItem("name", res.farmer.name);


            alert("✅ Login Successful");

            navigate("/farmer-dashboard");

        } catch (error) {

            setError(error.response?.data?.message || "Login Failed");

        }

        setLoading(false);

    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 flex justify-center items-center px-4">

            <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-8 w-full max-w-md">

                <div className="text-center mb-8">

                    <div className="text-6xl mb-2">
                        🌾
                    </div>

                    <h1 className="text-3xl font-bold text-green-700">
                        Farmer Login
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Welcome Back
                    </p>

                </div>

                {
                    error &&
                    <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-5 text-center">
                        {error}
                    </div>
                }

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <div>

                        <label className="font-medium">
                            Mobile Number
                        </label>

                        <input
                            type="text"
                            name="mobile"
                            placeholder="Enter Mobile Number"
                            value={formData.mobile}
                            onChange={handleChange}
                            className="w-full mt-2 border rounded-xl p-3 focus:ring-2 focus:ring-green-500 outline-none"
                            required
                        />

                    </div>

                    <div>

                        <label className="font-medium">
                            Password
                        </label>

                        <div className="relative">

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter Password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full mt-2 border rounded-xl p-3 pr-12 focus:ring-2 focus:ring-green-500 outline-none"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-5"
                            >
                                {showPassword ? "🙈" : "👁️"}
                            </button>

                        </div>

                    </div>

                    <button
                        disabled={loading}
                        className="w-full bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-xl font-semibold"
                    >
                        {
                            loading
                                ? "Logging in..."
                                : "Login"
                        }
                    </button>

                </form>

                <div className="text-center mt-6">

                    <p className="text-gray-600">

                        Don't have an account?

                        <Link
                            to="/farmer-register"
                            className="text-green-700 font-semibold ml-2 hover:underline"
                        >
                            Register
                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );

}

export default FarmerLogin;