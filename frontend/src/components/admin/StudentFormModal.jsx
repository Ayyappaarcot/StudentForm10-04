import { useState } from "react";

function StudentFormModal({ student, onClose, onSave }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    full_name: student?.full_name || "",
    father_name: student?.father_name || "",
    email: student?.email || "",
    mobile: student?.mobile || "",
    academic_info: {
      college_code: student?.academic_info?.college_code || "",
      course: student?.academic_info?.course || "",
      academic_year: student?.academic_info?.academic_year || "",
      study_year: student?.academic_info?.study_year || "",
      cgpa: student?.academic_info?.cgpa || "",
    },
    future_plan: {
      plan_after_graduation: student?.future_plan?.plan_after_graduation || "",
      career_goal: student?.future_plan?.career_goal || "",
      abroad_interest: student?.future_plan?.abroad_interest || "No",
      preferred_country: student?.future_plan?.preferred_country || "",
    },
    additional_info: {
      internship_completed: student?.additional_info?.internship_completed || "No",
      internship_interest: student?.additional_info?.internship_interest || "No",
      certification: student?.additional_info?.certification || "",
    },
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    const finalValue = type === "checkbox" ? (checked ? "Yes" : "No") : value;
    setFormData({ ...formData, [name]: finalValue });
  };

  const handleNestedInputChange = (section, event) => {
    const { name, value, type, checked } = event.target;
    const finalValue = type === "checkbox" ? (checked ? "Yes" : "No") : value;
    setFormData({
      ...formData,
      [section]: {
        ...formData[section],
        [name]: finalValue,
      },
    });
  };

  const handleSave = async () => {
    setLoading(true);
    setError("");
    try {
      if (student?.id) {
        await onSave(student.id, formData);
        setIsEditing(false);
        onClose();
      }
    } catch (err) {
      console.error(err);
      setError("Failed to save changes.");
    } finally {
      setLoading(false);
    }
  };

  if (!student) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={onClose} />

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
          &#8203;
        </span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="sm:flex sm:items-start">
              <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 className="text-xl leading-6 font-medium text-gray-900" id="modal-title">
                  Student Details: {student.full_name}
                </h3>

                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

                <div className="mt-4 border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-md font-semibold text-gray-700">Personal Information</h4>
                    {!isEditing && (
                      <button onClick={() => setIsEditing(true)} className="text-blue-600 text-sm hover:underline">
                        Edit
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500">Full Name</label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="full_name"
                          value={formData.full_name}
                          onChange={handleInputChange}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <p className="text-sm text-gray-900 font-medium">{student.full_name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500">Father&apos;s Name</label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="father_name"
                          value={formData.father_name}
                          onChange={handleInputChange}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <p className="text-sm text-gray-900 font-medium">{student.father_name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500">Email</label>
                      {isEditing ? (
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <p className="text-sm text-gray-900 font-medium">{student.email}</p>
                      )}
                    </div>
      
                    <div>
                      <label className="block text-xs text-gray-500">Mobile</label>
                      {isEditing ? (
                        <input
                          type="text"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleInputChange}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <p className="text-sm text-gray-900 font-medium">{student.mobile}</p>
                      )}
                    </div>
                  </div>

                  <h4 className="text-md font-semibold text-gray-700 mt-6 mb-2">Academic Information</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-md">
                    <div>
                      <span className="block text-xs text-gray-500">College Code</span>
                      {isEditing ? (
                        <input
                          type="text"
                          name="college_code"
                          value={formData.academic_info.college_code}
                          onChange={(event) => handleNestedInputChange("academic_info", event)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <span className="text-sm text-gray-900">{student.academic_info?.college_code || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500">Course</span>
                      {isEditing ? (
                        <input
                          type="text"
                          name="course"
                          value={formData.academic_info.course}
                          onChange={(event) => handleNestedInputChange("academic_info", event)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <span className="text-sm text-gray-900">{student.academic_info?.course || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500">Academic Year</span>
                      {isEditing ? (
                        <input
                          type="text"
                          name="academic_year"
                          value={formData.academic_info.academic_year}
                          onChange={(event) => handleNestedInputChange("academic_info", event)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <span className="text-sm text-gray-900">{student.academic_info?.academic_year || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500">Study Year</span>
                      {isEditing ? (
                        <input
                          type="text"
                          name="study_year"
                          value={formData.academic_info.study_year}
                          onChange={(event) => handleNestedInputChange("academic_info", event)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <span className="text-sm text-gray-900">{student.academic_info?.study_year || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500">CGPA/Percentage</span>
                      {isEditing ? (
                        <input
                          type="text"
                          name="cgpa"
                          value={formData.academic_info.cgpa}
                          onChange={(event) => handleNestedInputChange("academic_info", event)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm font-bold text-green-600"
                        />
                      ) : (
                        <span className="text-sm font-bold text-green-600">{student.academic_info?.cgpa || "N/A"}</span>
                      )}
                    </div>
                  </div>

                  <h4 className="text-md font-semibold text-gray-700 mt-6 mb-2">Future Plan &amp; Goals</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-md">
                    <div>
                      <span className="block text-xs text-gray-500">Plan After Graduation</span>
                      {isEditing ? (
                        <input
                          type="text"
                          name="plan_after_graduation"
                          value={formData.future_plan.plan_after_graduation}
                          onChange={(event) => handleNestedInputChange("future_plan", event)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <span className="text-sm text-gray-900">{student.future_plan?.plan_after_graduation || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500">Career Goal</span>
                      {isEditing ? (
                        <input
                          type="text"
                          name="career_goal"
                          value={formData.future_plan.career_goal}
                          onChange={(event) => handleNestedInputChange("future_plan", event)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <span className="text-sm text-gray-900">{student.future_plan?.career_goal || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500">Abroad Interest</span>
                      {isEditing ? (
                        <div className="mt-2 flex items-center">
                          <input
                            type="checkbox"
                            name="abroad_interest"
                            checked={formData.future_plan.abroad_interest === "Yes"}
                            onChange={(event) => handleNestedInputChange("future_plan", event)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-700">Yes</span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-900">{student.future_plan?.abroad_interest || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500">Preferred Country</span>
                      {isEditing ? (
                        <input
                          type="text"
                          name="preferred_country"
                          value={formData.future_plan.preferred_country}
                          onChange={(event) => handleNestedInputChange("future_plan", event)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <span className="text-sm text-gray-900">{student.future_plan?.preferred_country || "N/A"}</span>
                      )}
                    </div>
                  </div>

                  <h4 className="text-md font-semibold text-gray-700 mt-6 mb-2">Experience &amp; Certifications</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-md">
                    <div>
                      <span className="block text-xs text-gray-500">Internship Completed</span>
                      {isEditing ? (
                        <div className="mt-2 flex items-center">
                          <input
                            type="checkbox"
                            name="internship_completed"
                            checked={formData.additional_info.internship_completed === "Yes"}
                            onChange={(event) => handleNestedInputChange("additional_info", event)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-700">Yes</span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-900">{student.additional_info?.internship_completed || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500">Internship Interest</span>
                      {isEditing ? (
                        <div className="mt-2 flex items-center">
                          <input
                            type="checkbox"
                            name="internship_interest"
                            checked={formData.additional_info.internship_interest === "Yes"}
                            onChange={(event) => handleNestedInputChange("additional_info", event)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-700">Yes</span>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-900">{student.additional_info?.internship_interest || "N/A"}</span>
                      )}
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500">Certifications</span>
                      {isEditing ? (
                        <input
                          type="text"
                          name="certification"
                          value={formData.additional_info.certification}
                          onChange={(event) => handleNestedInputChange("additional_info", event)}
                          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                      ) : (
                        <span className="text-sm text-gray-900">{student.additional_info?.certification || "N/A"}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse border-t border-gray-200">
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={loading}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Close
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentFormModal;