const Navbar = ({ onLogout }) => {
  return (
    <nav className="bg-agricultural-800 text-white shadow-lg">
      <div className="container-app py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">🌾 AgroConnect</h1>
        <button
          onClick={onLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold transition-colors"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
