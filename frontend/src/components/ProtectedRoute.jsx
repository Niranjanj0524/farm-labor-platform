import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {

        return <Navigate to="/" replace />;

    }

    if (role === "farmer") {

        return children;

    }

    if (role === "labor") {

        return children;

    }

    return <Navigate to="/" replace />;

}

export default ProtectedRoute;