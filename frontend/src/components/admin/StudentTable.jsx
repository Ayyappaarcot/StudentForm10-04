function StudentTable({ students, loading, hideStudentInfo = false }) {

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!students || students.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-sm font-medium text-gray-900">No students found</h3>
        <p className="text-sm text-gray-500">Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="w-full">

      <table className="w-full table-fixed border border-gray-200">

        <thead className="bg-gray-100">
          <tr>

            {!hideStudentInfo && (
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Student Info
              </th>
            )}

            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Academic
            </th>

            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Future Plan
            </th>

            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
          Internship Interest     </th>

          </tr>
        </thead>

        <tbody className="bg-white divide-y divide-gray-200">

          {students.map((student) => (
            <tr key={student.id} className="hover:bg-gray-50">

              {!hideStudentInfo && (
                <td className="px-4 py-3">
                  <div className="text-sm font-medium text-gray-900">
                    {student.full_name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {student.email}
                  </div>
                  <div className="text-xs text-gray-400">
                    {student.mobile}
                  </div>
                </td>
              )}

              <td className="px-4 py-3">
                <div className="text-sm text-gray-900">
                  {student.academic_info?.course || "N/A"}
                </div>
                <div className="text-sm text-gray-500">
                  Year: {student.academic_info?.study_year || "N/A"}
                </div>
              </td>

              <td className="px-4 py-3">
                <div className="text-sm text-gray-900">
                  {student.future_plan?.plan_after_graduation || "N/A"}
                </div>
                <div className="text-sm text-gray-500">
                  {student.future_plan?.career_goal || "N/A"}
                </div>
              </td>

              <td className="px-4 py-3 text-sm text-gray-500">
  {student.additional_info?.internship_interest ? "Yes" : "No"}
</td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;


