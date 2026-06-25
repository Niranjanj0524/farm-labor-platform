import { useEffect, useState } from "react";
import { getMyRatings } from "../../services/ratingService";
import { useNavigate } from "react-router-dom";

function MyRatings() {

    const navigate = useNavigate();

    const [ratings, setRatings] = useState([]);
    const [average, setAverage] = useState(0);

    useEffect(() => {
        loadRatings();
    }, []);

    const loadRatings = async () => {
        try {
            const res = await getMyRatings();

            setRatings(res.ratings);
            setAverage(res.averageRating);

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            <div className="bg-blue-700 text-white p-4 flex justify-between">

                <h1 className="text-2xl font-bold">
                    ⭐ My Ratings
                </h1>

                <button
                    onClick={() => navigate("/labor-dashboard")}
                    className="bg-white text-blue-700 px-4 rounded"
                >
                    Dashboard
                </button>

            </div>

            <div className="max-w-5xl mx-auto p-6">

                <div className="bg-white rounded-lg shadow p-6 mb-6">

                    <h2 className="text-3xl font-bold">
                        ⭐ {average}
                    </h2>

                    <p className="text-gray-600">
                        Average Rating
                    </p>

                </div>

                {ratings.map((rating) => (

                    <div
                        key={rating._id}
                        className="bg-white shadow rounded-lg p-5 mb-4"
                    >

                        <h2 className="font-bold text-lg">
                            Farmer: {rating.farmer.name}
                        </h2>

                        <p className="text-yellow-600">
                            {"⭐".repeat(rating.stars)}
                        </p>

                        <p className="mt-2">
                            {rating.review}
                        </p>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default MyRatings;