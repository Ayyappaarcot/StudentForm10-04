function Navbar({ toggleSidebar }) {
  return (
    <div className="flex items-center justify-between bg-white shadow px-6 py-4">
      
      <button
        onClick={toggleSidebar}
        className="text-gray-700 text-xl md:hidden"
      >
        ☰
      </button>

      <h1 className="text-lg font-semibold text-gray-800">
        Admin Dashboard
      </h1>

      <div className="text-sm text-gray-500">
        Welcome Admin
      </div>

    </div>
  );
}

export default Navbar;