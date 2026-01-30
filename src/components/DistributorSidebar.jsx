const DistributorSidebar = ({ activeTab, onTabChange }) => {
  return (
    <aside className="w-full md:w-64 bg-white shadow-md md:min-h-screen">
      <nav className="p-4 md:p-6">
        <h3 className="text-lg font-bold text-agricultural-700 mb-6 md:block hidden">
          Navigation
        </h3>
        <ul className="space-y-2 flex md:flex-col gap-2 md:gap-0">
          <li className="flex-1 md:flex-none">
            <button
              onClick={() => onTabChange('overview')}
              className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-colors ${
                activeTab === 'overview'
                  ? 'bg-agricultural-700 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📊 Dashboard
            </button>
          </li>
          <li className="flex-1 md:flex-none">
            <button
              onClick={() => onTabChange('manage')}
              className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition-colors ${
                activeTab === 'manage'
                  ? 'bg-green-700 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📋 Manage
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default DistributorSidebar;
