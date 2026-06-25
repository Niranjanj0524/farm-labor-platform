import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">

      <h1 className="text-8xl font-bold text-green-700">
        404
      </h1>

      <h2 className="text-3xl mt-4 font-semibold">
        Page Not Found
      </h2>

      <p className="mt-3 text-gray-600">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-8 bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700"
      >
        Back to Home
      </Link>

    </div>
  );
}

export default NotFound;