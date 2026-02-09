import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, AlertCircle, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

export default function SetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [passwordValidation, setPasswordValidation] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
  });

  useEffect(() => {
    if (!token) {
      setError('Invalid or missing password setup token. Please check your email link.');
    }
  }, [token]);

  // Validate password requirements
  useEffect(() => {
    setPasswordValidation({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
    });
  }, [password]);

  const isPasswordValid = Object.values(passwordValidation).every(Boolean);
  const passwordsMatch = password === confirmPassword && password.length > 0;

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isPasswordValid) {
      setError('Password does not meet all requirements.');
      return;
    }

    if (!passwordsMatch) {
      setError('Passwords do not match.');
      return;
    }

    if (!token) {
      setError('Invalid token. Please request a new password setup link.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await api.post('http://localhost:8000/api/auth/set-password', {
        token,
        password,
      });
      setSuccess(true);
      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err: any) {
      setError(
        err.response?.data?.detail ||
        'Failed to set password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Set Your Password</h1>
          <p className="text-gray-600">
            Create a strong password for your Cognefi account
          </p>
        </div>

        {success ? (
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle2 className="w-16 h-16 text-green-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Password Set Successfully!</h2>
            <p className="text-gray-600 mb-6">
              You can now log in with your new password.
            </p>
            <p className="text-sm text-gray-500">
              Redirecting to login page in a moment...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSetPassword} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Password Requirements */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700 mb-3">Password Requirements:</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                    passwordValidation.length ? 'bg-green-100' : 'bg-gray-200'
                  }`}>
                    {passwordValidation.length && <span className="text-green-600 font-bold">✓</span>}
                  </div>
                  <span className={`text-sm ${passwordValidation.length ? 'text-green-700' : 'text-gray-600'}`}>
                    At least 8 characters
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                    passwordValidation.uppercase ? 'bg-green-100' : 'bg-gray-200'
                  }`}>
                    {passwordValidation.uppercase && <span className="text-green-600 font-bold">✓</span>}
                  </div>
                  <span className={`text-sm ${passwordValidation.uppercase ? 'text-green-700' : 'text-gray-600'}`}>
                    One uppercase letter (A-Z)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                    passwordValidation.lowercase ? 'bg-green-100' : 'bg-gray-200'
                  }`}>
                    {passwordValidation.lowercase && <span className="text-green-600 font-bold">✓</span>}
                  </div>
                  <span className={`text-sm ${passwordValidation.lowercase ? 'text-green-700' : 'text-gray-600'}`}>
                    One lowercase letter (a-z)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                    passwordValidation.number ? 'bg-green-100' : 'bg-gray-200'
                  }`}>
                    {passwordValidation.number && <span className="text-green-600 font-bold">✓</span>}
                  </div>
                  <span className={`text-sm ${passwordValidation.number ? 'text-green-700' : 'text-gray-600'}`}>
                    One number (0-9)
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:border-transparent ${
                    confirmPassword && !passwordsMatch
                      ? 'border-red-300 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-blue-500'
                  }`}
                />
              </div>
              {confirmPassword && !passwordsMatch && (
                <p className="text-sm text-red-600 mt-1">Passwords do not match</p>
              )}
              {confirmPassword && passwordsMatch && (
                <p className="text-sm text-green-600 mt-1">Passwords match</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !isPasswordValid || !passwordsMatch}
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {loading ? 'Setting Password...' : 'Set Password'}
            </button>
          </form>
        )}

        <p className="text-xs text-gray-500 text-center mt-6">
          This password setup link is valid for 1 hour.
        </p>
      </div>
    </div>
  );
}
