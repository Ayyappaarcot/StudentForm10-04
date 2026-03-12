import { useLocation } from "react-router-dom";

function AdminFilters({ filters, onFilterChange, layout = "horizontal" }) {
  const location = useLocation();
  const currentPath = location.pathname;

  const handleChange = (event) => {
    const { name, value } = event.target;
    onFilterChange({ ...filters, [name]: value });
  };

  const handleReset = () => {
    onFilterChange({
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
  };

  const inputClasses =
    "mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md shadow-sm border bg-white";

  const gridClasses =
    layout === "sidebar"
      ? "flex flex-col gap-4"
      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4";

  return (
    <div className="bg-white p-6 shadow rounded-lg border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium text-gray-900">Filters</h2>
        <button
          onClick={handleReset}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors focus:outline-none"
        >
          Reset Filters
        </button>
      </div>

      <div className={gridClasses}>
        <div className="col-span-1 md:col-span-2 lg:col-span-4 mb-2">
          <label htmlFor="search" className="block text-sm font-medium text-gray-700">
            Search
          </label>
          <div className="mt-1 relative rounded-md shadow-sm">
            <input
              type="text"
              name="search"
              id="search"
              value={filters.search}
              onChange={handleChange}
              className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-4 sm:text-sm border-gray-300 rounded-md py-2 border"
              placeholder="Search by Name, Email, or Mobile..."
            />
          </div>
        </div>

        {(currentPath.includes("dashboard") ||
          currentPath.includes("students") ||
          currentPath.includes("academic-info")) && (
          <>
            {(currentPath.includes("dashboard") || currentPath.includes("students")) && (
              <>
                <div>
                  <label htmlFor="full_name" className="block text-sm font-medium text-gray-700">
                    Student Name
                  </label>
                  <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    value={filters.full_name}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="Specific Name"
                  />
                </div>
                <div>
                  <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">
                    Mobile Number
                  </label>
                  <input
                    type="text"
                    id="mobile"
                    name="mobile"
                    value={filters.mobile}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="Specific Mobile"
                  />
                </div>
              </>
            )}
            {(currentPath.includes("dashboard") || currentPath.includes("academic-info")) && (
              <div>
                <label htmlFor="cgpa" className="block text-sm font-medium text-gray-700">
                  CGPA
                </label>
                <input
                  type="text"
                  id="cgpa"
                  name="cgpa"
                  value={filters.cgpa}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="e.g. 8.5"
                />
              </div>
            )}
            <div>
              <label htmlFor="department" className="block text-sm font-medium text-gray-700">
                Department
              </label>
              <select
                id="department"
                name="department"
                value={filters.department}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">All Departments</option>
                <option value="B.Tech">B.Tech</option>
                <option value="B.Sc">B.Sc</option>
                <option value="B.Com">B.Com</option>
                <option value="MBA">MBA</option>
                <option value="MCA">MCA</option>
              </select>
            </div>
            <div>
              <label htmlFor="year_of_study" className="block text-sm font-medium text-gray-700">
                Year of Study
              </label>
              <select
                id="year_of_study"
                name="year_of_study"
                value={filters.year_of_study}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">All Years</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
                <option value="5">5th Year</option>
              </select>
            </div>
          </>
        )}

        {(currentPath.includes("dashboard") || currentPath.includes("future-planning")) && (
          <div>
            <label htmlFor="plan_after_graduation" className="block text-sm font-medium text-gray-700">
              Plan After Graduation
            </label>
            <select
              id="plan_after_graduation"
              name="plan_after_graduation"
              value={filters.plan_after_graduation}
              onChange={handleChange}
              className={inputClasses}
            >
              <option value="">All Plans</option>
              <option value="Higher Studies in India">Higher Studies in India</option>
              <option value="Higher Studies Abroad">Higher Studies Abroad</option>
              <option value="Job in India">Job in India</option>
              <option value="Job Abroad">Job Abroad</option>
              <option value="Start a Business">Start a Business</option>
              <option value="Competitive Exams">Competitive Exams</option>
              <option value="Not Decided">Not Decided</option>
            </select>
          </div>
        )}

        {(currentPath.includes("dashboard") ||
          currentPath.includes("future-planning") ||
          currentPath.includes("student-interest")) && (
          <div>
            <label htmlFor="career_goal" className="block text-sm font-medium text-gray-700">
              Career Goal Type
            </label>
            <select
              id="career_goal"
              name="career_goal"
              value={filters.career_goal}
              onChange={handleChange}
              className={inputClasses}
            >
              <option value="">All Goals</option>
              <option value="Technical Career">Technical Career</option>
              <option value="Management Career">Management Career</option>
              <option value="Research Career">Research Career</option>
              <option value="Government Sector">Government Sector</option>
              <option value="Business / Startup">Business / Startup</option>
              <option value="Undecided">Undecided</option>
            </select>
          </div>
        )}

        {(currentPath.includes("dashboard") || currentPath.includes("student-interest")) && (
          <>
            <div>
              <label htmlFor="abroad_interest" className="block text-sm font-medium text-gray-700">
                Study Abroad Interest
              </label>
              <select
                id="abroad_interest"
                name="abroad_interest"
                value={filters.abroad_interest}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">Any</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
                <option value="Maybe">Maybe</option>
              </select>
            </div>
            <div>
              <label htmlFor="internship_interest" className="block text-sm font-medium text-gray-700">
                Internship Interest Area
              </label>
              <select
                id="internship_interest"
                name="internship_interest"
                value={filters.internship_interest}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">Any</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
          </>
        )}

        {(currentPath.includes("dashboard") || currentPath.includes("additional-info")) && (
          <>
            <div>
              <label htmlFor="internship_completed" className="block text-sm font-medium text-gray-700">
                Internship Completed
              </label>
              <select
                id="internship_completed"
                name="internship_completed"
                value={filters.internship_completed}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">Any</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>

            <div>
              <label htmlFor="certification" className="block text-sm font-medium text-gray-700">
                Certifications
              </label>
              <input
                type="text"
                id="certification"
                name="certification"
                value={filters.certification}
                onChange={handleChange}
                className={`${inputClasses} bg-white`}
                placeholder="e.g. AWS, React"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AdminFilters;