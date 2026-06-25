import axios from "axios";

const API_URL = "http://localhost:5000/api/labor";

export const registerLabor = async (laborData) => {
  const response = await axios.post(`${API_URL}/register`, laborData);

  return response.data;
};


export const getLaborProfile = async () => {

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

export const updateLaborProfile = async (laborData) => {

    const token = localStorage.getItem("token");

    const response = await axios.put(
        `${API_URL}/profile`,
        laborData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const changeLaborPassword = async (passwordData) => {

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