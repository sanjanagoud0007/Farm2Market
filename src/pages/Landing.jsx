import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-agricultural-100 via-white to-agricultural-50">
      {/* Header */}
      <header className="bg-agricultural-800 text-white shadow-lg">
        <div className="container-app py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold">🌾 AgroConnect</h1>
          <p className="text-agricultural-100">Connecting Farmers & Distributors</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container-app py-16 md:py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Direct Market Connection for Farmers
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Transparent pricing, real-time crop requirements, and fair deals
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {/* Farmer Section */}
          <div className="card p-8 text-center">
            <div className="text-6xl mb-4">👨‍🌾</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">For Farmers</h3>
            <p className="text-gray-600 mb-6">
              Browse market prices, find distributors, and get fair deals for your crops
            </p>
            <div className="space-y-3">
              <Link to="/farmer/login" className="btn-primary block w-full">
                Farmer Login
              </Link>
              <Link to="/farmer/register" className="btn-secondary block w-full">
                Create Account
              </Link>
            </div>
          </div>

          {/* Distributor Section */}
          <div className="card p-8 text-center">
            <div className="text-6xl mb-4">🏪</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">For Distributors</h3>
            <p className="text-gray-600 mb-6">
              Post crop requirements, connect with farmers, and manage your business
            </p>
            <div className="space-y-3">
              <Link to="/distributor/login" className="btn-primary block w-full">
                Distributor Login
              </Link>
              <Link to="/distributor/register" className="btn-secondary block w-full">
                Register Business
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-agricultural-50 py-16 md:py-24 mt-12">
        <div className="container-app">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Why Choose AgroConnect?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-6 text-center">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Fair Pricing</h3>
              <p className="text-gray-600">
                Transparent market rates ensure farmers get the best value for their crops
              </p>
            </div>

            <div className="card p-6 text-center">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Easy to Use</h3>
              <p className="text-gray-600">
                Simple, farmer-friendly interface designed for all levels of tech comfort
              </p>
            </div>

            <div className="card p-6 text-center">
              <div className="text-5xl mb-4">🔗</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Direct Connection</h3>
              <p className="text-gray-600">
                Connect directly with market distributors without middlemen
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-agricultural-900 text-white py-8">
        <div className="container-app text-center">
          <p className="text-agricultural-100">
            &copy; 2024 AgroConnect. Supporting Agriculture, One Connection at a Time.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
