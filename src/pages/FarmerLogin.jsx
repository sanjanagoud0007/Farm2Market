import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';

const FarmerLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { login } = useAuth();

  const validateForm = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'Username is required';
    if (!password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      login(username, 'farmer');
      navigate('/farmer/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-agricultural-100 to-agricultural-50 flex items-center justify-center p-4">
      <div className="card w-full max-w-md p-8 shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-agricultural-700 mb-2">🌾 AgroConnect</h1>
          <h2 className="text-2xl font-bold text-gray-800">Farmer Login</h2>
          <p className="text-gray-600 mt-2">Access market prices and distributor info</p>
        </div>

        <form onSubmit={handleLogin}>
          <InputField
            label="Username"
            icon="👤"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={errors.username}
          />

          <InputField
            label="Password"
            type="password"
            icon="🔒"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />

          <button type="submit" className="btn-primary w-full mb-4">
            Login
          </button>
        </form>

        <p className="text-center text-gray-600">
          Don't have an account?{' '}
          <Link to="/farmer/register" className="text-agricultural-600 font-bold hover:underline">
            Register here
          </Link>
        </p>

        <div className="mt-6 pt-4 border-t border-gray-300">
          <p className="text-center text-gray-600 mb-2">Are you a distributor?</p>
          <Link
            to="/distributor/login"
            className="block text-center btn-secondary w-full"
          >
            Distributor Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FarmerLogin;
