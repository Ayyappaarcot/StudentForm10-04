
// /* eslint-disable react-hooks/set-state-in-effect */
// import { useCallback, useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { useOutletContext } from "react-router-dom";
// import StudentFormModal from "../components/admin/StudentFormModal";
// import StudentTable from "../components/admin/StudentTable";
// // import mockStudentsSeed from "../data/mockstudent";

// const PAGE_SIZE = 5;

// function normalize(value) {
//   return (value || "").toString().trim().toLowerCase();
// }

// function applyLocalFilters(students, filters) {
//   return students.filter((student) => {
//     const fullName = normalize(student.full_name);
//     const email = normalize(student.email);
//     const mobile = normalize(student.mobile);

//     if (filters.search) {
//       const query = normalize(filters.search);
//       if (
//         !fullName.includes(query) &&
//         !email.includes(query) &&
//         !mobile.includes(query)
//       ) {
//         return false;
//       }
//     }

//     return true;
//   });
// }

// function AdminDashboard({
//   pageTitle = "Dashboard",
//   description = "Overview of all student records.",
// }) {
//   const [students, setStudents] = useState([]);
//   // pagination rows
// // const startIndex = (page - 1) * PAGE_SIZE;
// // const paginatedStudents = students.slice(startIndex, startIndex + PAGE_SIZE);

//   const [stats, setStats] = useState({
//     total_students: 0,
//     total_colleges: 0,
//     total_departments: 0,
//   });

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [timeInfo, setTimeInfo] = useState({
//     time: "",
//     date: "",
//     greeting: "",
//   });

//   const [useLocalData, setUseLocalData] = useState(false);
//   const [localStudents, setLocalStudents] = useState(() => []);

//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalCount, setTotalCount] = useState(0);

//   const { filters, userName } = useOutletContext() || { filters: {} };

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedStudent, setSelectedStudent] = useState(null);

//   const isDashboard = pageTitle === "Dashboard";

//   /* Time update */
//   useEffect(() => {
//     const updateTime = () => {
//       const now = new Date();

//       const timeStr = now.toLocaleTimeString("en-US", {
//         hour: "numeric",
//         minute: "2-digit",
//         hour12: true,
//       });

//       const dateStr = now.toLocaleDateString("en-US", {
//         weekday: "long",
//         year: "numeric",
//         month: "short",
//         day: "numeric",
//       });

//       const hour = now.getHours();

//       let greetingStr = "Good Evening";
//       if (hour < 12) greetingStr = "Good Morning";
//       else if (hour < 18) greetingStr = "Good Afternoon";

//       setTimeInfo({ time: timeStr, date: dateStr, greeting: greetingStr });
//     };

//     updateTime();
//     const timer = setInterval(updateTime, 60000);
//     return () => clearInterval(timer);
//   }, []);

//   /* Dashboard stats */
//   useEffect(() => {
//     axios
//       .get("http://127.0.0.1:8000/api/students/dashboard/")
//       .then((res) => {
//         setStats(res.data);
//       })
//       .catch((err) => console.error(err));
//   }, []);

//   const filteredLocalStudents = useMemo(
//     () => applyLocalFilters(localStudents, filters || {}),
//     [localStudents, filters]
//   );

//   const fetchFromLocal = useCallback(() => {
//     const total = filteredLocalStudents.length;
//     const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

//     const start = (page - 1) * PAGE_SIZE;
//     const paged = filteredLocalStudents.slice(start, start + PAGE_SIZE);

//     setStudents(paged);
//     setTotalCount(total);
//     setTotalPages(pages);
//     setLoading(false);
//   }, [filteredLocalStudents, page]);

//   const fetchStudents = useCallback(async () => {
//     setLoading(true);

//     if (useLocalData) {
//       fetchFromLocal();
//       return;
//     }

//     try {
//       const params = new URLSearchParams();
//       params.append("page", page);

//       if (filters) {
//         Object.entries(filters).forEach(([key, value]) => {
//           if (value) params.append(key, value);
//         });
//       }

//       const response = await axios.get(
//         `http://127.0.0.1:8000/api/students/admin/students/?${params.toString()}`
//       );

//       const results = response.data.results || response.data || [];

//       setStudents(results);

//       if (response.data.count !== undefined) {
//         const pages = Math.ceil(response.data.count / PAGE_SIZE);
//         setTotalCount(response.data.count);
//         setTotalPages(pages);
//       } else {
//         // const pages = Math.ceil(results.length / PAGE_SIZE);
//         // setTotalCount(results.length);
//         // setTotalPages(pages);
//         setTotalCount(results.length);
// setTotalPages(Math.ceil(results.length / PAGE_SIZE));
//       }

//       setUseLocalData(false);
//     } catch (err) {
//       console.error(err);
//       setUseLocalData(true);
//       fetchFromLocal();
//       return;
//     }

//     setLoading(false);
//   }, [page, filters, useLocalData, fetchFromLocal]);

//   useEffect(() => {
//     fetchStudents();
//   }, [fetchStudents]);

//   const handleViewDetails = (student) => {
//     setSelectedStudent(student);
//     setIsModalOpen(true);
//   };

//   const handleDelete = async (studentId) => {
//     if (!window.confirm("Are you sure you want to delete this student record?"))
//       return;

//     try {
//       await axios.delete(
//         `http://127.0.0.1:8000/api/students/admin/students/${studentId}/`
//       );
//       fetchStudents();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setSelectedStudent(null);
//   };
//   const downloadExcel = async () => {
//   try {
//     const response = await axios.get(
//       "http://127.0.0.1:8000/api/students/download-excel/",
//       { responseType: "blob" }
//     );

//     const url = window.URL.createObjectURL(new Blob([response.data]));
//     const link = document.createElement("a");
//     link.href = url;
//     link.setAttribute("download", "students_full_data.xlsx");
//     document.body.appendChild(link);
//     link.click();
//   } catch (error) {
//     console.error("Download failed", error);
//   }
// };

//   return (
//     <div className="flex flex-col h-full">

//       {/* HEADER */}
//       <header className="bg-white shadow rounded-lg mb-6 border border-gray-200">
//         <div className="px-6 py-5 flex items-center justify-between">

//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">
//               {isDashboard
//                 ? `${timeInfo.greeting}, ${userName || "Admin"}!`
//                 : pageTitle}
//             </h1>

//             <p className="mt-1 text-sm text-gray-500">
//               {isDashboard
//                 ? "Here is the summary of your student records."
//                 : description}
//             </p>
//           </div>
      

//           {isDashboard && (
//             <div className="text-right hidden sm:block">
//               <p className="text-lg font-semibold text-teal-600">
//                 {timeInfo.time}
//               </p>
//               <p className="text-xs text-gray-500 mt-0.5">{timeInfo.date}</p>
//             </div>
//           )}

//         </div>
//       </header>

//       <main className="flex-1 w-full max-w-7xl mx-auto px-4">

//         {error && (
//           <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
//             <p className="text-sm text-red-700">{error}</p>
//           </div>
//         )}

//         {/* DASHBOARD CARDS */}
//         {isDashboard && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">

//             <div className="bg-blue-500 text-white p-6 rounded-xl shadow">
//               <p>Total Students</p>
//               <p className="text-3xl font-bold">{stats.total_students}</p>
//             </div>

//             <div className="bg-purple-500 text-white p-6 rounded-xl shadow">
//               <p>Total Colleges</p>
//               <p className="text-3xl font-bold">{stats.total_colleges}</p>
//             </div>

//             <div className="bg-pink-500 text-white p-6 rounded-xl shadow">
//               <p>Total Departments</p>
//               <p className="text-3xl font-bold">{stats.total_departments}</p>
//             </div>

//           </div>
//         )}

//         {/* STUDENT TABLE */}
//         {/* <div className="mt-8 bg-white shadow rounded-lg border border-gray-200">

//           <div className="overflow-x-auto">

//             <StudentTable
//               students={students}
//               loading={loading}
//               onView={handleViewDetails}
//               onDelete={handleDelete}
//             />

//           </div>

//         </div> */}
//         {/* <div className="mt-8 bg-white shadow rounded-lg border border-gray-200"> */}
//         <div className="mt-8 bg-white shadow rounded-lg border border-gray-200 select-none">

//   <StudentTable
//       // students={paginatedStudents}
//        students={students}

//     loading={loading}
//   />

//   {/* Pagination */}
//   <div className="flex justify-between items-center px-6 py-4 border-t">

//     <p className="text-sm text-gray-600">
//       Showing page {page} of {totalPages}
//     </p>

//     <div className="flex gap-2">

//       <button
//         onClick={() => setPage(page - 1)}
//         disabled={page === 1}
//         className="px-3 py-1 bg-gray-200 rounded disabled:opacity-40"
//       >
//         Previous
//       </button>

//       <button
//         onClick={() => setPage(page + 1)}
//         disabled={page === totalPages}
//         className="px-3 py-1 bg-blue-500 text-white rounded disabled:opacity-40"
//       >
//         Next
//       </button>

//     </div>

//   </div>
//   <div className="flex justify-center pb-6">
//   <button
//     onClick={downloadExcel}
//     className="bg-green-600 text-white px-6 py-2 rounded-lg"
//   >
//     Download Excel
//   </button>
// </div>

// </div>

//       </main>

//       {isModalOpen && (
//         <StudentFormModal
//           student={selectedStudent}
//           onClose={closeModal}
//         />
//       )}

//     </div>
//   );
// }

// export default AdminDashboard;




//  /* eslint-disable react-hooks/set-state-in-effect */
// import { useCallback, useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { useOutletContext } from "react-router-dom";
// import StudentFormModal from "../components/admin/StudentFormModal";
// import StudentTable from "../components/admin/StudentTable";
// import mockStudentsSeed from "../data/mockstudent";

// const PAGE_SIZE = 5;

// function normalize(value) {
//   return (value || "").toString().trim().toLowerCase();
// }

// function applyLocalFilters(students, filters) {
//   return students.filter((student) => {
//     const fullName = normalize(student.full_name);
//     const email = normalize(student.email);
//     const mobile = normalize(student.mobile);

//     if (filters.search) {
//       const query = normalize(filters.search);
//       if (
//         !fullName.includes(query) &&
//         !email.includes(query) &&
//         !mobile.includes(query)
//       ) {
//         return false;
//       }
//     }

//     return true;
//   });
// }

// function AdminDashboard({
//   pageTitle = "Dashboard",
//   description = "Overview of all student records.",
// }) {
//   const [students, setStudents] = useState([]);
//   const [stats, setStats] = useState({
//     total_students: 0,
//     total_colleges: 0,
//     total_departments: 0,
//   });

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [timeInfo, setTimeInfo] = useState({
//     time: "",
//     date: "",
//     greeting: "",
//   });

//   const [useLocalData, setUseLocalData] = useState(false);
//   const [localStudents] = useState(mockStudentsSeed);

//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalCount, setTotalCount] = useState(0);

//   const { filters, userName } = useOutletContext() || { filters: {} };

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedStudent, setSelectedStudent] = useState(null);

//   const isDashboard = pageTitle === "Dashboard";

//   /* Time update */
//   useEffect(() => {
//     const updateTime = () => {
//       const now = new Date();

//       const timeStr = now.toLocaleTimeString("en-US", {
//         hour: "numeric",
//         minute: "2-digit",
//         hour12: true,
//       });

//       const dateStr = now.toLocaleDateString("en-US", {
//         weekday: "long",
//         year: "numeric",
//         month: "short",
//         day: "numeric",
//       });

//       const hour = now.getHours();

//       let greetingStr = "Good Evening";
//       if (hour < 12) greetingStr = "Good Morning";
//       else if (hour < 18) greetingStr = "Good Afternoon";

//       setTimeInfo({ time: timeStr, date: dateStr, greeting: greetingStr });
//     };

//     updateTime();
//     const timer = setInterval(updateTime, 60000);
//     return () => clearInterval(timer);
//   }, []);

//   /* Dashboard stats */
//   useEffect(() => {
//     axios
//       .get("http://127.0.0.1:8000/api/students/dashboard/")
//       .then((res) => setStats(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   const filteredLocalStudents = useMemo(
//     () => applyLocalFilters(localStudents, filters || {}),
//     [localStudents, filters]
//   );

//   const fetchFromLocal = useCallback(() => {
//     const total = filteredLocalStudents.length;
//     const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

//     const start = (page - 1) * PAGE_SIZE;
//     const paged = filteredLocalStudents.slice(start, start + PAGE_SIZE);

//     setStudents(paged);
//     setTotalCount(total);
//     setTotalPages(pages);
//     setLoading(false);
//   }, [filteredLocalStudents, page]);

//   const fetchStudents = useCallback(async () => {
//     setLoading(true);

//     if (useLocalData) {
//       fetchFromLocal();
//       return;
//     }

//     try {
//       const params = new URLSearchParams();
//       params.append("page", page);

//       if (filters) {
//         Object.entries(filters).forEach(([key, value]) => {
//           if (value) params.append(key, value);
//         });
//       }

//       const response = await axios.get(
//         `http://127.0.0.1:8000/api/students/admin/students/?${params.toString()}`
//       );

//       const results = response.data.results || response.data || [];
//       setStudents(results);

//       if (response.data.count !== undefined) {
//         const pages = Math.ceil(response.data.count / PAGE_SIZE);
//         setTotalCount(response.data.count);
//         setTotalPages(pages);
//       } else {
//         setTotalCount(results.length);
//         setTotalPages(Math.ceil(results.length / PAGE_SIZE));
//       }

//       setUseLocalData(false);
//     } catch (err) {
//       console.error(err);
//       setUseLocalData(true);
//       fetchFromLocal();
//       return;
//     }

//     setLoading(false);
//   }, [page, filters, fetchFromLocal, useLocalData]);

//   /* FIXED useEffect */
//   useEffect(() => {
//     fetchStudents();
//   }, [page, filters]);

//   const handleViewDetails = (student) => {
//     setSelectedStudent(student);
//     setIsModalOpen(true);
//   };

//   const handleDelete = async (studentId) => {
//     if (!window.confirm("Are you sure you want to delete this student record?"))
//       return;

//     try {
//       await axios.delete(
//         `http://127.0.0.1:8000/api/students/admin/students/${studentId}/`
//       );
//       fetchStudents();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setSelectedStudent(null);
//   };

//   const downloadExcel = async () => {
//     try {
//       const response = await axios.get(
//         "http://127.0.0.1:8000/api/students/download-excel/",
//         { responseType: "blob" }
//       );

//       const url = window.URL.createObjectURL(new Blob([response.data]));
//       const link = document.createElement("a");
//       link.href = url;
//       link.setAttribute("download", "students_full_data.xlsx");
//       document.body.appendChild(link);
//       link.click();
//     } catch (error) {
//       console.error("Download failed", error);
//     }
//   };

//   return (
//     <div className="flex flex-col h-full">
//       {/* HEADER */}
//       <header className="bg-white shadow rounded-lg mb-6 border border-gray-200">
//         <div className="px-6 py-5 flex items-center justify-between">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">
//               {isDashboard
//                 ? `${timeInfo.greeting}, ${userName || "Admin"}!`
//                 : pageTitle}
//             </h1>

//             <p className="mt-1 text-sm text-gray-500">
//               {isDashboard
//                 ? "Here is the summary of your student records."
//                 : description}
//             </p>
//           </div>

//           {isDashboard && (
//             <div className="text-right hidden sm:block">
//               <p className="text-lg font-semibold text-teal-600">
//                 {timeInfo.time}
//               </p>
//               <p className="text-xs text-gray-500 mt-0.5">{timeInfo.date}</p>
//             </div>
//           )}
//         </div>
//       </header>

//       <main className="flex-1 w-full max-w-7xl mx-auto px-4">
//         {/* DASHBOARD CARDS */}
//         {isDashboard && (
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
//             <div className="bg-blue-500 text-white p-6 rounded-xl shadow">
//               <p>Total Students</p>
//               <p className="text-3xl font-bold">{stats.total_students}</p>
//             </div>

//             <div className="bg-purple-500 text-white p-6 rounded-xl shadow">
//               <p>Total Colleges</p>
//               <p className="text-3xl font-bold">{stats.total_colleges}</p>
//             </div>

//             <div className="bg-pink-500 text-white p-6 rounded-xl shadow">
//               <p>Total Departments</p>
//               <p className="text-3xl font-bold">{stats.total_departments}</p>
//             </div>
//           </div>
//         )}

//         {/* STUDENT TABLE */}
//         <div className="mt-8 bg-white shadow rounded-lg border border-gray-200 select-none">
//           <StudentTable
//             students={students}
//             loading={loading}
//             onView={handleViewDetails}
//             onDelete={handleDelete}
//           />

//           {/* Pagination */}
//           <div className="flex justify-between items-center px-6 py-4 border-t">
//             <p className="text-sm text-gray-600">
//               Showing page {page} of {totalPages}
//             </p>

//             <div className="flex gap-2">
//               <button
//                 onClick={() => setPage(page - 1)}
//                 disabled={page === 1}
//                 className="px-3 py-1 bg-gray-200 rounded disabled:opacity-40"
//               >
//                 Previous
//               </button>

//               <button
//                 onClick={() => setPage(page + 1)}
//                 disabled={page === totalPages}
//                 className="px-3 py-1 bg-blue-500 text-white rounded disabled:opacity-40"
//               >
//                 Next
//               </button>
//             </div>
//           </div>

//           <div className="flex justify-center pb-6">
//             <button
//               onClick={downloadExcel}
//               className="bg-green-600 text-white px-6 py-2 rounded-lg"
//             >
//               Download Excel
//             </button>
//           </div>
//         </div>
//       </main>

//       {isModalOpen && (
//         <StudentFormModal student={selectedStudent} onClose={closeModal} />
//       )}
//     </div>
//   );
// }

// export default AdminDashboard;







// /* eslint-disable react-hooks/set-state-in-effect */
// import { useCallback, useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { useOutletContext } from "react-router-dom";
// import StudentFormModal from "../components/admin/StudentFormModal";
// import StudentTable from "../components/admin/StudentTable";
// import mockStudentsSeed from "../data/mockstudent";
// import Sidebar from "../components/layout/Sidebar";

// const PAGE_SIZE = 5;

// function normalize(value) {
//   return (value || "").toString().trim().toLowerCase();
// }

// function applyLocalFilters(students, filters) {
//   return students.filter((student) => {
//     const fullName = normalize(student.full_name);
//     const email = normalize(student.email);
//     const mobile = normalize(student.mobile);

//     if (filters.search) {
//       const query = normalize(filters.search);

//       if (
//         !fullName.includes(query) &&
//         !email.includes(query) &&
//         !mobile.includes(query)
//       ) {
//         return false;
//       }
//     }

//     return true;
//   });
// }

// function AdminDashboard({
//   pageTitle = "Dashboard",
//   description = "Overview of all student records.",
// }) {

//   const [students, setStudents] = useState([]);

//   const [stats, setStats] = useState({
//     total_students: 0,
//     total_colleges: 0,
//     total_departments: 0,
//   });

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [timeInfo, setTimeInfo] = useState({
//     time: "",
//     date: "",
//     greeting: "",
//   });

//   const [useLocalData, setUseLocalData] = useState(false);
//   const [localStudents] = useState(mockStudentsSeed);

//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalCount, setTotalCount] = useState(0);

//   /* SAFE OUTLET CONTEXT */
//   const outlet = useOutletContext() || {};
//   const filters = outlet.filters || {};
//   const userName = outlet.userName;
//   /* TEMP FIX */


//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedStudent, setSelectedStudent] = useState(null);

//   const isDashboard = pageTitle === "Dashboard";

//   /* TIME */
//   useEffect(() => {

//     const updateTime = () => {

//       const now = new Date();

//       const timeStr = now.toLocaleTimeString("en-US", {
//         hour: "numeric",
//         minute: "2-digit",
//         hour12: true,
//       });

//       const dateStr = now.toLocaleDateString("en-US", {
//         weekday: "long",
//         year: "numeric",
//         month: "short",
//         day: "numeric",
//       });

//       const hour = now.getHours();

//       let greetingStr = "Good Evening";

//       if (hour < 12) greetingStr = "Good Morning";
//       else if (hour < 18) greetingStr = "Good Afternoon";

//       setTimeInfo({
//         time: timeStr,
//         date: dateStr,
//         greeting: greetingStr
//       });
//     };

//     updateTime();

//     const timer = setInterval(updateTime, 60000);

//     return () => clearInterval(timer);

//   }, []);

//   /* DASHBOARD STATS */
//   useEffect(() => {

//     axios
//       .get("http://127.0.0.1:8000/api/students/dashboard/")
//       .then((res) => setStats(res.data))
//       .catch((err) => console.error(err));

//   }, []);
//   /* DISABLE CTRL + C COPY */
// useEffect(() => {
//   const disableCopy = (e) => {
//     if (e.ctrlKey && e.key.toLowerCase() === "c") {
//       e.preventDefault();
//     }
//   };

//   window.addEventListener("keydown", disableCopy);

//   return () => {
//     window.removeEventListener("keydown", disableCopy);
//   };
// }, []);

//   /* FILTER LOCAL DATA */
//   const filteredLocalStudents = useMemo(() => {
//     return applyLocalFilters(localStudents, filters);
//   }, [localStudents, filters]);

//   /* LOCAL FETCH */
//   const fetchFromLocal = useCallback(() => {

//     const total = filteredLocalStudents.length;

//     const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

//     const start = (page - 1) * PAGE_SIZE;

//     const paged = filteredLocalStudents.slice(start, start + PAGE_SIZE);

//     setStudents(paged);
//     setTotalCount(total);
//     setTotalPages(pages);
//     setLoading(false);

//   }, [filteredLocalStudents, page]);

//   /* API FETCH */
//   const fetchStudents = useCallback(async () => {

//     setLoading(true);

//     if (useLocalData) {
//       fetchFromLocal();
//       return;
//     }

//     try {

//       const params = new URLSearchParams();

//       params.append("page", page);

//       Object.entries(filters).forEach(([key, value]) => {
//         if (value) params.append(key, value);
//       });

//       const response = await axios.get(
//         `http://127.0.0.1:8000/api/students/admin/students/?${params.toString()}`
//       );

//       const results = response.data.results || response.data || [];

//       setStudents(results);

//       if (response.data.count !== undefined) {

//         const pages = Math.ceil(response.data.count / PAGE_SIZE);

//         setTotalCount(response.data.count);
//         setTotalPages(pages);

//       } else {

//         setTotalCount(results.length);
//         setTotalPages(Math.ceil(results.length / PAGE_SIZE));

//       }

//       setUseLocalData(false);

//     } catch (err) {

//       console.error(err);

//       setUseLocalData(true);

//       fetchFromLocal();
//       setLoading(false);   // ADD THIS LINE

//       return;

//     }

//     setLoading(false);

//   }, [page, filters, fetchFromLocal, useLocalData]);

//   /* LOAD DATA */
//   useEffect(() => {
//     fetchStudents();
//  }, [page]);
 

//   const handleViewDetails = (student) => {

//     setSelectedStudent(student);
//     setIsModalOpen(true);

//   };

//   const handleDelete = async (studentId) => {

//     if (!window.confirm("Delete this student?")) return;

//     try {

//       await axios.delete(
//         `http://127.0.0.1:8000/api/students/admin/students/${studentId}/`
//       );

//       fetchStudents();

//     } catch (err) {
//       console.error(err);
//     }

//   };

//   const closeModal = () => {

//     setIsModalOpen(false);
//     setSelectedStudent(null);

//   };

//   const downloadExcel = async () => {

//     try {

//       const response = await axios.get(
//         "http://127.0.0.1:8000/api/students/download-excel/",
//         { responseType: "blob" }
//       );

//       const url = window.URL.createObjectURL(new Blob([response.data]));

//       const link = document.createElement("a");

//       link.href = url;
//       link.setAttribute("download", "students.xlsx");

//       document.body.appendChild(link);

//       link.click();

//     } catch (error) {
//       console.error(error);
//     }

//   };

//   // return (

//   //   <div className="flex flex-col h-full">
//   return (
//   <div className="flex min-h-screen">
//     {/* SIDEBAR */}
// <div className="w-64 border-r border-gray-200">
//   <Sidebar userName={userName || "Admin"} />
// </div>

//     {/* MAIN CONTENT */}
//     <div className="flex-1 flex flex-col">

//       {/* HEADER */}
//       <header className="bg-white shadow rounded-lg mb-6 border border-gray-200">

//         <div className="px-6 py-5 flex items-center justify-between">

//           <div>

//             <h1 className="text-2xl font-bold text-gray-900">
//               {isDashboard
//                 ? `${timeInfo.greeting}, ${userName || "Admin"}!`
//                 : pageTitle}
//             </h1>

//             <p className="text-sm text-gray-500 mt-1">
//               {isDashboard
//                 ? "Here is the summary of your student records."
//                 : description}
//             </p>

//           </div>

//           {isDashboard && (

//             <div className="text-right hidden sm:block">

//               <p className="text-lg font-semibold text-teal-600">
//                 {timeInfo.time}
//               </p>

//               <p className="text-xs text-gray-500">
//                 {timeInfo.date}
//               </p>

//             </div>

//           )}

//         </div>

//       </header>

//       <main className="flex-1 max-w-7xl mx-auto w-full px-4">
//         {/* FILTER SECTION */}


//         {isDashboard && (

//           <div className="grid md:grid-cols-3 gap-6 mt-4">

//             <div className="bg-blue-500 text-white p-6 rounded-xl shadow">
//               <p>Total Students</p>
//               <p className="text-3xl font-bold">{stats.total_students}</p>
//             </div>

//             <div className="bg-purple-500 text-white p-6 rounded-xl shadow">
//               <p>Total Colleges</p>
//               <p className="text-3xl font-bold">{stats.total_colleges}</p>
//             </div>

//             <div className="bg-pink-500 text-white p-6 rounded-xl shadow">
//               <p>Total Departments</p>
//               <p className="text-3xl font-bold">{stats.total_departments}</p>
//             </div>

//           </div>

//         )}

//         {/* TABLE */}
//         {/* <div className="mt-8 bg-white shadow rounded-lg border"> */}
//         <div
//   className="mt-8 bg-white shadow rounded-lg border select-none"
//   onContextMenu={(e) => e.preventDefault()}
// >

//           <StudentTable
//             students={students}
//             loading={loading}
//             onView={handleViewDetails}
//             onDelete={handleDelete}
//           />

//           {/* PAGINATION */}
//           <div className="flex justify-between px-6 py-4 border-t">

//             <p>Page {page} of {totalPages}</p>

//             <div className="flex gap-2">

//               <button
//                 disabled={page === 1}
//                 onClick={() => setPage(page - 1)}
//                 className="px-3 py-1 bg-gray-200 rounded"
//               >
//                 Previous
//               </button>

//               <button
//                 disabled={page === totalPages}
//                 onClick={() => setPage(page + 1)}
//                 className="px-3 py-1 bg-blue-500 text-white rounded"
//               >
//                 Next
//               </button>

//             </div>

//           </div>

//           <div className="flex justify-center pb-6">

//             <button
//               onClick={downloadExcel}
//               className="bg-green-600 text-white px-6 py-2 rounded-lg"
//             >
//               Download Excel
//             </button>

//           </div>

//         </div>

//       </main>

//       {isModalOpen && (
//         <StudentFormModal
//           student={selectedStudent}
//           onClose={closeModal}
//         />
//       )}

//     </div>
// </div>
//   );
// }

// export default AdminDashboard;





/* eslint-disable react-hooks/set-state-in-effect */
import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
import StudentFormModal from "../components/admin/StudentFormModal";
import StudentTable from "../components/admin/StudentTable";
import mockStudentsSeed from "../data/mockstudent";
import Sidebar from "../components/layout/Sidebar";
import AdminFilters from "../components/admin/AdminFilters";

const PAGE_SIZE = 5;

function normalize(value) {
  return (value || "").toString().trim().toLowerCase();
}

function applyLocalFilters(students, filters) {
  return students.filter((student) => {
    const fullName = normalize(student.full_name);
    const email = normalize(student.email);
    const mobile = normalize(student.mobile);

    if (filters.search) {
      const query = normalize(filters.search);

      if (
        !fullName.includes(query) &&
        !email.includes(query) &&
        !mobile.includes(query)
      ) {
        return false;
      }
    }

    return true;
  });
}

function AdminDashboard({
  pageTitle = "Dashboard",
  description = "Overview of all student records.",
}) {

  const [students, setStudents] = useState([]);

  const [stats, setStats] = useState({
    total_students: 0,
    total_colleges: 0,
    total_departments: 0,
  });
  /* ADD HERE */
const [filters, setFilters] = useState({
  search: "",
  full_name: "",
  mobile: "",
  cgpa: "",
  department: "",
  year_of_study: "",
  plan_after_graduation: "",
  career_goal: "",
  abroad_interest: "",
  internship_completed: "",
  internship_interest: "",
  certification: "",
});


  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [timeInfo, setTimeInfo] = useState({
    time: "",
    date: "",
    greeting: "",
  });

  const [useLocalData, setUseLocalData] = useState(false);
  const [localStudents] = useState(mockStudentsSeed);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  /* SAFE OUTLET CONTEXT */
  const outlet = useOutletContext() || {};
  // const filters = outlet.filters || {};
  const userName = outlet.userName;
  /* TEMP FIX */


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const isDashboard = pageTitle === "Dashboard";

  /* TIME */
  useEffect(() => {

    const updateTime = () => {

      const now = new Date();

      const timeStr = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });

      const dateStr = now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "short",
        day: "numeric",
      });

      const hour = now.getHours();

      let greetingStr = "Good Evening";

      if (hour < 12) greetingStr = "Good Morning";
      else if (hour < 18) greetingStr = "Good Afternoon";

      setTimeInfo({
        time: timeStr,
        date: dateStr,
        greeting: greetingStr
      });
    };

    updateTime();

    const timer = setInterval(updateTime, 60000);

    return () => clearInterval(timer);

  }, []);

  /* DASHBOARD STATS */
  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/api/students/dashboard/")
      .then((res) => setStats(res.data))
      .catch((err) => console.error(err));

  }, []);
  /* DISABLE CTRL + C COPY */
useEffect(() => {
  const disableCopy = (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === "c") {
      e.preventDefault();
    }
  };

  window.addEventListener("keydown", disableCopy);

  return () => {
    window.removeEventListener("keydown", disableCopy);
  };
}, []);

  /* FILTER LOCAL DATA */
  const filteredLocalStudents = useMemo(() => {
    return applyLocalFilters(localStudents, filters);
  }, [localStudents, filters]);

  /* LOCAL FETCH */
  const fetchFromLocal = useCallback(() => {

    const total = filteredLocalStudents.length;

    const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

    const start = (page - 1) * PAGE_SIZE;

    const paged = filteredLocalStudents.slice(start, start + PAGE_SIZE);

    setStudents(paged);
    setTotalCount(total);
    setTotalPages(pages);
    setLoading(false);

  }, [filteredLocalStudents, page]);

  /* API FETCH */
  const fetchStudents = useCallback(async () => {

    setLoading(true);

    if (useLocalData) {
      fetchFromLocal();
      return;
    }

    try {

      const params = new URLSearchParams();

      params.append("page", page);

      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });

      const response = await axios.get(
        `http://127.0.0.1:8000/api/students/admin/students/?${params.toString()}`
      );

      const results = response.data.results || response.data || [];

      setStudents(results);

      if (response.data.count !== undefined) {

        const pages = Math.ceil(response.data.count / PAGE_SIZE);

        setTotalCount(response.data.count);
        setTotalPages(pages);

      } else {

        setTotalCount(results.length);
        setTotalPages(Math.ceil(results.length / PAGE_SIZE));

      }

      setUseLocalData(false);

    } catch (err) {

      console.error(err);

      setUseLocalData(true);

      fetchFromLocal();
      setLoading(false);   // ADD THIS LINE

      return;

    }

    setLoading(false);

  }, [page, filters, fetchFromLocal, useLocalData]);

  /* LOAD DATA */
  useEffect(() => {
    fetchStudents();
 }, [page, filters]);
 

  const handleViewDetails = (student) => {

    setSelectedStudent(student);
    setIsModalOpen(true);

  };

  const handleDelete = async (studentId) => {

    if (!window.confirm("Delete this student?")) return;

    try {

      await axios.delete(
        `http://127.0.0.1:8000/api/students/admin/students/${studentId}/`
      );

      fetchStudents();

    } catch (err) {
      console.error(err);
    }

  };

  const closeModal = () => {

    setIsModalOpen(false);
    setSelectedStudent(null);

  };

  const downloadExcel = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/students/download-excel/",
        { responseType: "blob" }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));

      const link = document.createElement("a");

      link.href = url;
      link.setAttribute("download", "students.xlsx");

      document.body.appendChild(link);

      link.click();

    } catch (error) {
      console.error(error);
    }

  };

  // return (

  //   <div className="flex flex-col h-full">
  return (
  <div className="flex min-h-screen">
    {/* SIDEBAR */}
{/* <div className="w-64 border-r border-gray-200"> */}
<div className="w-64 border-r border-gray-200 sticky top-0 h-screen">
  <Sidebar userName={userName || "Admin"} />
</div>

    {/* MAIN CONTENT */}
    <div className="flex-1 flex flex-col">

      {/* HEADER */}
      {/* <header className="bg-white shadow rounded-lg mb-6 border border-gray-200"> */}
      <header className="bg-white shadow rounded-lg mb-6 mt-6 border border-gray-200">

        <div className="px-6 py-5 flex items-center justify-between">

          <div>

            <h1 className="text-2xl font-bold text-gray-900">
              {isDashboard
                ? `${timeInfo.greeting}, ${userName || "Admin"}!`
                : pageTitle}
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              {isDashboard
                ? "Here is the summary of your student records."
                : description}
            </p>

          </div>

          {isDashboard && (

            <div className="text-right hidden sm:block">

              <p className="text-lg font-semibold text-teal-600">
                {timeInfo.time}
              </p>

              <p className="text-xs text-gray-500">
                {timeInfo.date}
              </p>

            </div>

          )}

        </div>

      </header>

      {/* <main className="flex-1 max-w-7xl mx-auto w-full px-4"> */}
      <main className="flex-1 max-w-full w-full px-3">
      
      
        {/* FILTER SECTION */}


        {isDashboard && (

          <div className="grid md:grid-cols-3 gap-6 mt-4">

            <div className="bg-blue-500 text-white p-6 rounded-xl shadow">
              <p>Total Students</p>
              <p className="text-3xl font-bold">{stats.total_students}</p>
            </div>

            <div className="bg-purple-500 text-white p-6 rounded-xl shadow">
              <p>Total Colleges</p>
              <p className="text-3xl font-bold">{stats.total_colleges}</p>
            </div>

            <div className="bg-pink-500 text-white p-6 rounded-xl shadow">
              <p>Total Departments</p>
              <p className="text-3xl font-bold">{stats.total_departments}</p>
            </div>

          </div>

        )}
          {/* ADD FILTERS HERE */}
  {!isDashboard && (
  <AdminFilters
    filters={filters}
    onFilterChange={setFilters}
  />
)}

        {/* TABLE */}
        {/* <div className="mt-8 bg-white shadow rounded-lg border"> */}
        <div
  className="mt-8 bg-white shadow rounded-lg border select-none"
  onContextMenu={(e) => e.preventDefault()}
>

          <StudentTable
            students={students}
            loading={loading}
            onView={handleViewDetails}
            onDelete={handleDelete}
          />

          {/* PAGINATION */}
          <div className="flex justify-between px-6 py-4 border-t">

            <p>Page {page} of {totalPages}</p>

            <div className="flex gap-2">

              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="px-3 py-1 bg-gray-200 rounded"
              >
                Previous
              </button>

              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                Next
              </button>

            </div>

          </div>

          <div className="flex justify-center pb-6">

            <button
              onClick={downloadExcel}
              className="bg-green-600 text-white px-6 py-2 rounded-lg"
            >
              Download Excel
            </button>

          </div>

        </div>

      </main>

      {isModalOpen && (
        <StudentFormModal
          student={selectedStudent}
          onClose={closeModal}
        />
      )}

    </div>
</div>
  );
}

export default AdminDashboard;