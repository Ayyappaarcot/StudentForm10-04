import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaGraduationCap } from "react-icons/fa";
import {
  FiBook,
  FiCalendar,
  FiFileText,
  FiGrid,
  FiSettings,
  FiStar,
  FiUsers,
} from "react-icons/fi";

const USER = {
  role: "Admin",
};

function Sidebar({ userName, setUserName, closeSidebar }) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(userName);

  const handleSaveName = () => {
    setUserName(tempName);
    setIsEditingName(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSaveName();
    }
  };

  const baseLinkClasses =
    "flex items-center w-full px-3 py-2 text-sm rounded-md transition-colors duration-150 ease-in-out group";

  const inactiveClasses =
    "text-gray-500 hover:text-gray-900 hover:bg-gray-100";

  const activeClasses = "text-white bg-teal-600 font-medium";

  return (
    <div className="flex flex-col w-full h-full bg-white overflow-y-auto hide-scrollbar">
      
      {/* Logo */}
      <div className="flex items-center px-6 py-5 border-b border-gray-100">
        <FaGraduationCap className="w-8 h-8 text-orange-500 mr-2" />
        <span className="text-xl font-bold tracking-tight text-gray-800">
          Super Admin
        </span>
      </div>

      {/* User Profile */}
      {/* <div className="px-4 py-4 mb-2">
        <div className="bg-orange-50 rounded-lg p-3 flex items-center">
          <img
            src={`https://ui-avatars.com/api/?name=${userName.replace(
              " ",
              "+"
            )}&background=FDBA74&color=C2410C&rounded=true`}
            alt="User Avatar"
            className="w-10 h-10 rounded-full bg-orange-200"
          />

          <div className="ml-3 flex-1">
            {isEditingName ? (
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full text-sm font-semibold text-gray-900 bg-white border border-gray-300 rounded px-1 py-0.5 focus:outline-none focus:border-orange-500"
                autoFocus
              />
            ) : (
              <p className="text-sm font-semibold text-gray-900 truncate pr-2.5">
                {userName}
              </p>
            )}

            <p className="text-xs text-gray-500 mt-0.5">{USER.role}</p>
          </div>

          {isEditingName ? (
            <button
              onClick={handleSaveName}
              className="ml-auto text-teal-600 hover:text-teal-800 text-xs font-medium"
            >
              Save
            </button>
          ) : (
            <FiSettings
              onClick={() => setIsEditingName(true)}
              className="ml-auto text-gray-400 w-4 h-4 cursor-pointer hover:text-orange-500"
            />
          )}
        </div>
      </div> */}

      {/* Navigation */}
      <div className="flex-1 px-3 flex flex-col gap-1 pb-8">

        <NavLink
          to="/superadmin/dashboard"
          onClick={closeSidebar}
          className={({ isActive }) =>
            `${baseLinkClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <FiGrid className="w-5 h-5 mr-3" /> Dashboard
        </NavLink>

        <NavLink
          to="/superadmin/students"
          onClick={closeSidebar}
          className={({ isActive }) =>
            `${baseLinkClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <FiUsers className="w-5 h-5 mr-3" /> Students
        </NavLink>

        <NavLink
          to="/superadmin/academic-info"
          onClick={closeSidebar}
          className={({ isActive }) =>
            `${baseLinkClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <FiBook className="w-5 h-5 mr-3" /> Academic Information
        </NavLink>

        <NavLink
          to="/superadmin/student-interest"
          onClick={closeSidebar}
          className={({ isActive }) =>
            `${baseLinkClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <FiStar className="w-5 h-5 mr-3" /> Student Interest
        </NavLink>

        <NavLink
          to="/superadmin/future-planning"
          onClick={closeSidebar}
          className={({ isActive }) =>
            `${baseLinkClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <FiCalendar className="w-5 h-5 mr-3" /> Future Planning
        </NavLink>

        <NavLink
          to="/superadmin/additional-info"
          onClick={closeSidebar}
          className={({ isActive }) =>
            `${baseLinkClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          <FiFileText className="w-5 h-5 mr-3" /> Additional Information
        </NavLink>

      </div>
    </div>
  );
}

export default Sidebar;