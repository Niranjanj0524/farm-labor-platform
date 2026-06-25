import axios from "axios";

const API_URL = "http://localhost:5000/api/farmers";

// ================= REGISTER FARMER =================

export const registerFarmer = async (farmerData) => {
    const response = await axios.post(
        `${API_URL}/register`,
        farmerData
    );

    return response.data;
};

// ================= GET FARMER PROFILE =================

export const getFarmerProfile = async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get(
        `${API_URL}/profile`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

// ================= UPDATE FARMER PROFILE =================

export const updateFarmerProfile = async (farmerData) => {
    const token = localStorage.getItem("token");

    const response = await axios.put(
        `${API_URL}/profile`,
        farmerData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const changeFarmerPassword = async (passwordData) => {

    const token = localStorage.getItem("token");

    const response = await axios.put(
        `${API_URL}/change-password`,
        passwordData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};