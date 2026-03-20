

// import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// import AdminDashboard from "../pages/AdminDashboard";
// import StudentFormPage from "../pages/StudentFormPage";
// import AdminLogin from "../pages/SuperAdminLogin";

// function AppRoutes() {

//   const isAdminLoggedIn = localStorage.getItem("superAdminAuth");

//   return (
//     <BrowserRouter>
//       <Routes>

//         {/* Student Form */}
//         <Route path="/" element={<StudentFormPage />} />
//         <Route path="/form" element={<StudentFormPage directOpen />} />

//         {/* Super Admin Login */}
//         <Route path="/superadmin" element={<AdminLogin />} />

//         {/* Admin Pages */}

//         <Route
//           path="/superadmin/dashboard"
//           element={
//             isAdminLoggedIn
//               ? (
//                 <AdminDashboard
//                   pageTitle="Dashboard"
//                   description="Overview of all student records."
//                 />
//               )
//               : <Navigate to="/superadmin" replace />
//           }
//         />

//         <Route
//           path="/superadmin/students"
//           element={
//             isAdminLoggedIn
//               ? (
//                 <AdminDashboard
//                   pageTitle="Students"
//                   description="View and manage all enrolled students."
//                 />
//               )
//               : <Navigate to="/superadmin" replace />
//           }
//         />

//         <Route
//           path="/superadmin/academic-info"
//           element={
//             isAdminLoggedIn
//               ? (
//                 <AdminDashboard
//                   pageTitle="Academic Information"
//                   description="Review students' academic performance and courses."
//                 />
//               )
//               : <Navigate to="/superadmin" replace />
//           }
//         />

//         <Route
//           path="/superadmin/student-interest"
//           element={
//             isAdminLoggedIn
//               ? (
//                 <AdminDashboard
//                   pageTitle="Student Interest"
//                   description="Track student interests and extracurriculars."
//                 />
//               )
//               : <Navigate to="/superadmin" replace />
//           }
//         />

//         <Route
//           path="/superadmin/future-planning"
//           element={
//             isAdminLoggedIn
//               ? (
//                 <AdminDashboard
//                   pageTitle="Future Planning"
//                   description="Monitor students' future academic and career plans."
//                 />
//               )
//               : <Navigate to="/superadmin" replace />
//           }
//         />

//         <Route
//           path="/superadmin/additional-info"
//           element={
//             isAdminLoggedIn
//               ? (
//                 <AdminDashboard
//                   pageTitle="Additional Information"
//                   description="View supplementary student data."
//                 />
//               )
//               : <Navigate to="/superadmin" replace />
//           }
//         />

//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default AppRoutes;


import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useEffect } from "react";

import AdminDashboard from "../pages/AdminDashboard";
import StudentFormPage from "../pages/StudentFormPage";
import AdminLogin from "../pages/SuperAdminLogin";

function AppRoutes() {

  // 🔥 STRICT LOGIN (always reset on refresh)
  useEffect(() => {
    sessionStorage.removeItem("superAdminAuth");
  }, []);

  // 🔐 Protected Route
  const ProtectedRoute = ({ children }) => {
    const isLoggedIn = sessionStorage.getItem("superAdminAuth") === "true";

    if (!isLoggedIn) {
      return <Navigate to="/superadmin" replace />;
    }

    return children;
  };

  return (
    <BrowserRouter>
      <Routes>

        {/* Student Form */}
        <Route path="/" element={<StudentFormPage />} />
        <Route path="/form" element={<StudentFormPage directOpen />} />

        {/* Login */}
        <Route path="/superadmin" element={<AdminLogin />} />

        {/* 🔐 Protected Routes */}

        <Route
          path="/superadmin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard
                pageTitle="Dashboard"
                description="Overview of all student records."
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/superadmin/students"
          element={
            <ProtectedRoute>
              <AdminDashboard
                pageTitle="Students"
                description="View and manage all enrolled students."
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/superadmin/academic-info"
          element={
            <ProtectedRoute>
              <AdminDashboard
                pageTitle="Academic Information"
                description="Review students' academic performance and courses."
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/superadmin/student-interest"
          element={
            <ProtectedRoute>
              <AdminDashboard
                pageTitle="Student Interest"
                description="Track student interests and extracurriculars."
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/superadmin/future-planning"
          element={
            <ProtectedRoute>
              <AdminDashboard
                pageTitle="Future Planning"
                description="Monitor students' future academic and career plans."
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/superadmin/additional-info"
          element={
            <ProtectedRoute>
              <AdminDashboard
                pageTitle="Additional Information"
                description="View supplementary student data."
              />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;