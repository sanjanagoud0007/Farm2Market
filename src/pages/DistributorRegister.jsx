import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';

const DistributorRegister = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { register } = useAuth();

  const validateForm = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'Username is required';
    if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!mobile.trim() || mobile.length !== 10)
      newErrors.mobile = 'Valid 10-digit mobile number is required';
    return newErrors;
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      register(username, 'distributor');
      navigate('/distributor/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center p-4">
      <div className="card w-full max-w-md p-8 shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-agricultural-700 mb-2">🌾 AgroConnect</h1>
          <h2 className="text-2xl font-bold text-gray-800">Distributor Registration</h2>
          <p className="text-gray-600 mt-2">Register to manage your requirements</p>
        </div>

        <form onSubmit={handleRegister}>
          <InputField
            label="Business Name"
            icon="🏢"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={errors.username}
          />

          <InputField
            label="Mobile Number"
            type="tel"
            icon="📱"
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replaceAll(/\D/g, '').slice(0, 10))}
            error={errors.mobile}
          />

          <InputField
            label="Password"
            type="password"
            icon="🔒"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />

          <div className="mb-4">
            <label htmlFor="confirmPassword" className="block text-gray-700 font-semibold mb-2">Confirm Password</label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-xl">🔒</span>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`input-field pl-10 ${
                  errors.confirmPassword ? 'border-red-500 focus:ring-red-500' : ''
                }`}
                placeholder="Confirm Password"
              />
            </div>
            {password && confirmPassword && (
              <p
                className={`text-sm mt-1 ${
                  password === confirmPassword ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {password === confirmPassword ? '✓ Passwords match' : '✗ Passwords do not match'}
              </p>
            )}
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
            )}
          </div>

          <button type="submit" className="btn-primary w-full mb-4">
            Register Business
          </button>
        </form>

        <p className="text-center text-gray-600">
          Already registered?{' '}
          <Link to="/distributor/login" className="text-agricultural-600 font-bold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default DistributorRegister;
