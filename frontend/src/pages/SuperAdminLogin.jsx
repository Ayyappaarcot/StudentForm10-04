// import React, { useState } from "react";

// function SuperAdminLogin() {

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (username === "superadmin" && password === "1234") {

//       localStorage.setItem("superAdminAuth", "true");

//       // reload router so protected routes work
//       window.location.href = "/superadmin/dashboard";

//     } else {
//       alert("Invalid Username or Password");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

//       <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 sm:p-10">

//         {/* Logo */}
//         <div className="flex items-center justify-center gap-2 mb-6">
//           <span className="text-blue-500 text-2xl font-bold">Just</span>
//           <span className="text-red-500 text-2xl font-bold">Klick</span>
//         </div>

//         <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-red-600">
//           Login for SuperAdmin
//         </h2>

//         <form onSubmit={handleSubmit} className="flex flex-col gap-4">

//           <input
//             type="text"
//             placeholder="Username"
//             className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-600 outline-none"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-600 outline-none"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button
//             type="submit"
//             className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition mt-2"
//           >
//             Submit
//           </button>

//         </form>

//       </div>
//     </div>
//   );
// }

// export default SuperAdminLogin;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SuperAdminLogin() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); // ✅ ADD THIS

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
  username.trim().toLowerCase() === "superadmin" &&
  password.trim() === "1234"
) {

      // ✅ store login
      // localStorage.setItem("superAdminAuth", "true");
      sessionStorage.setItem("superAdminAuth", "true");

      // ✅ navigate (NO reload)
      navigate("/superadmin/dashboard");

    } else {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8 sm:p-10">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="text-blue-500 text-2xl font-bold">Just</span>
          <span className="text-red-500 text-2xl font-bold">Klick</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-red-600">
          Login for SuperAdmin
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Username"
            className="w-full px-4 py-3 border rounded-lg"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 border rounded-lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 rounded-lg"
          >
            Submit
          </button>

        </form>

      </div>
    </div>
  );
}

export default SuperAdminLogin;