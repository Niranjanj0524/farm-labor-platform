import { BrowserRouter, Routes, Route } from "react-router-dom";

// Home
import Home from "./pages/Home";

// Farmer Authentication
import FarmerRegister from "./pages/FarmerRegister";
import FarmerLogin from "./pages/FarmerLogin";

// Labor Authentication
import LaborRegister from "./pages/LaborRegister";
import LaborLogin from "./pages/LaborLogin";

// Farmer Pages
import FarmerDashboard from "./pages/farmer/FarmerDashboard";
import PostJob from "./pages/farmer/PostJob";
import MyJobs from "./pages/farmer/MyJobs";
import EditJob from "./pages/farmer/EditJob";
import FarmerProfile from "./pages/farmer/FarmerProfile";
import FarmerSettings from "./pages/farmer/FarmerSettings";
import Applicants from "./pages/farmer/Applicants";
import EditFarmerProfile from "./pages/farmer/EditFarmerProfile";
import WorkHistory from "./pages/farmer/WorkHistory";

// Labor Pages
import LaborDashboard from "./pages/labor/LaborDashboard";
import AvailableJobs from "./pages/labor/AvailableJobs";
import AppliedJobs from "./pages/labor/AppliedJobs";
import LaborProfile from "./pages/labor/LaborProfile";
import LaborSettings from "./pages/labor/LaborSettings";
import EditLaborProfile from "./pages/labor/EditLaborProfile";
import LaborWorkHistory from "./pages/labor/WorkHistory";
import MyRatings from "./pages/labor/MyRatings";

// Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

// 404 Page
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* ================= HOME ================= */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* ================= FARMER AUTH ================= */}

        <Route
          path="/farmer-register"
          element={<FarmerRegister />}
        />

        <Route
          path="/farmer-login"
          element={<FarmerLogin />}
        />

        {/* ================= LABOR AUTH ================= */}

        <Route
          path="/labor-register"
          element={<LaborRegister />}
        />

        <Route
          path="/labor-login"
          element={<LaborLogin />}
        />

        {/* ================= FARMER ================= */}

        <Route
          path="/farmer-dashboard"
          element={
            <ProtectedRoute>
              <FarmerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/farmer/post-job"
          element={
            <ProtectedRoute>
              <PostJob />
            </ProtectedRoute>
          }
        />

        <Route
          path="/farmer/my-jobs"
          element={
            <ProtectedRoute>
              <MyJobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/farmer/edit-job/:id"
          element={
            <ProtectedRoute>
              <EditJob />
            </ProtectedRoute>
          }
        />

        <Route
          path="/farmer/applicants"
          element={
            <ProtectedRoute>
              <Applicants />
            </ProtectedRoute>
          }
        />

        <Route
          path="/farmer/profile"
          element={
            <ProtectedRoute>
              <FarmerProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/farmer/settings"
          element={
            <ProtectedRoute>
              <FarmerSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/farmer/edit-profile"
          element={
            <ProtectedRoute>
              <EditFarmerProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/farmer/work-history"
          element={
            <ProtectedRoute>
              <WorkHistory />
            </ProtectedRoute>
          }
        />
        {/* ================= LABOR ================= */}
        <Route
          path="/labor-dashboard"
          element={
            <ProtectedRoute>
              <LaborDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/labor/available-jobs"
          element={
            <ProtectedRoute>
              <AvailableJobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/labor/applied-jobs"
          element={
            <ProtectedRoute>
              <AppliedJobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/labor-profile"
          element={
            <ProtectedRoute>
              <LaborProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/labor/settings"
          element={
            <ProtectedRoute>
              <LaborSettings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/labor/edit-profile"
          element={
            <ProtectedRoute>
              <EditLaborProfile />
            </ProtectedRoute>
          }
        />

        <Route
              path="/labor/work-history"
          element={
            <ProtectedRoute>
              <LaborWorkHistory />
            </ProtectedRoute>
          }
        />
        <Route
              path="/my-ratings"
          element={
            <ProtectedRoute>
              <MyRatings />
            </ProtectedRoute>
          }
        />

        {/* ================= 404 ================= */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;