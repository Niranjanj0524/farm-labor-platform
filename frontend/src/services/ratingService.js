
import axios from "axios";

const RATING_API = "http://localhost:5000/api/ratings";

export const addRating = async (ratingData) => {
    const token = localStorage.getItem("token");

    const response = await axios.post(
        RATING_API,
        ratingData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};

export const getMyRatings = async () => {
    const token = localStorage.getItem("token");

    const response = await axios.get(
        `${RATING_API}/my-ratings`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};