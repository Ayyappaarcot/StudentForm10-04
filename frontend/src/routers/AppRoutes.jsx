import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "../components/layout/AdminLayout";
import AdminDashboard from "../pages/AdminDashboard";
// import HomePage from "../pages/HomePage";
import StudentFormPage from "../pages/StudentFormPage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Student Form */}
        <Route path="/" element={<StudentFormPage />} />
        {/* <Route path="/home" element={<HomePage />} /> */}
        <Route path="/form" element={<StudentFormPage directOpen />} />

        {/* Admin Panel */}
        <Route path="/superadmin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route
            path="dashboard"
            element={
              <AdminDashboard
                pageTitle="Dashboard"
                description="Overview of all student records."
              />
            }
          />

          <Route
            path="students"
            element={
              <AdminDashboard
                pageTitle="Students"
                description="View and manage all enrolled students."
              />
            }
          />

          <Route
            path="academic-info"
            element={
              <AdminDashboard
                pageTitle="Academic Information"
                description="Review students' academic performance and courses."
              />
            }
          />

          <Route
            path="student-interest"
            element={
              <AdminDashboard
                pageTitle="Student Interest"
                description="Track student interests and extracurriculars."
              />
            }
          />

          <Route
            path="future-planning"
            element={
              <AdminDashboard
                pageTitle="Future Planning"
                description="Monitor students' future academic and career plans."
              />
            }
          />

          <Route
            path="additional-info"
            element={
              <AdminDashboard
                pageTitle="Additional Information"
                description="View supplementary student data."
              />
            }
          />

          <Route
            path="*"
            element={
              <div className="p-8 text-center text-gray-500">
                Page under construction...
              </div>
            }
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
