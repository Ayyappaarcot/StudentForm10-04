import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AdminFilters from "../admin/AdminFilters";
import Navbar from "./Navbar"
import Sidebar from "./Sidebar";

const initialFilters = {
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
};

function AdminLayout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);
  const [userName, setUserName] = useState("Admin");
  const [filters, setFilters] = useState(initialFilters);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isDashboard = location.pathname.endsWith("dashboard");

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-900 bg-opacity-50 transition-opacity md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 transition-all duration-300 ease-in-out bg-white md:relative md:flex shrink-0 border-r border-gray-200 ${
          sidebarOpen
            ? "translate-x-0 w-64 shadow-2xl md:shadow-none"
            : "-translate-x-full w-64 md:translate-x-0 md:w-0 overflow-hidden"
        }`}
      >
        <Sidebar
          userName={userName}
          setUserName={setUserName}
          closeSidebar={() => {
            if (window.innerWidth < 768) {
              setSidebarOpen(false);
            }
          }}
        />
      </div>

      <div className="flex flex-col flex-1 w-full overflow-hidden">
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#f8f9fa] p-6 hide-scrollbar flex flex-col">
          {isDashboard ? (
            <div className="flex flex-col xl:flex-row gap-6 h-full">
              <div className="flex-1 flex flex-col min-w-0">
                <Outlet context={{ filters, userName }} />
              </div>
              {/* <div className="w-full xl:w-80 shrink-0">
                <AdminFilters
                  filters={filters}
                  onFilterChange={setFilters}
                  layout="sidebar"
                />
              </div> */}
            </div>
          ) : (
            <>
              <AdminFilters
                filters={filters}
                onFilterChange={setFilters}
                layout="horizontal"
              />
              <div className="mt-6 flex-1">
                <Outlet context={{ filters, userName }} />
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;