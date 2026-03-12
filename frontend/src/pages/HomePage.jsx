import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-lg p-10 text-center border border-gray-100">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">Welcome</h1>
        <p className="text-gray-600 mb-8">
          Welcome to the Student Details Portal.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/form"
            className="px-6 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Open Student Form
          </Link>
          <Link
            to="/admin"
            className="px-6 py-3 rounded-lg bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition"
          >
            Go to Admin
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
