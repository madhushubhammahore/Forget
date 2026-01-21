import React, { useState } from 'react';
import { AlertCircle, CheckCircle, Lock, Mail, Phone, User, Eye, EyeOff } from 'lucide-react';

// API Service using Axios
// To use real axios, install it: npm install axios
// Then uncomment the import below and remove the mock axios implementation

// import axios from 'axios';

// Mock axios for demonstration (remove this when using real axios)
const axios = {
  get: async (url) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const MOCK_DB = [
      { id: 1, username: 'john_doe', email: 'john@example.com', phone: '+1234567890', otp: '123456' },
      { id: 2, username: 'jane_smith', email: 'jane@example.com', phone: '+9876543210', otp: '654321' },
      { id: 3, username: 'alice_wonder', email: 'alice@example.com', phone: '+1122334455', otp: '111222' },
      { id: 4, username: 'bob_builder', email: 'bob@example.com', phone: '+5544332211', otp: '999888' }
    ];
    
    const username = url.split('username=')[1];
    const user = MOCK_DB.find(u => u.username.toLowerCase() === username?.toLowerCase());
    
    if (user) {
      return { data: { success: true, data: user } };
    }
    return { data: { success: false, message: 'Username not found' } };
  },
  post: async (url, data) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { data: { success: true, message: 'OTP sent successfully' } };
  }
};

// API Configuration
const API_BASE_URL = 'http://localhost:3000/api'; // Change this to your server URL

// API Service
const api = {
  // Verify username and get user details
  verifyUsername: async (username) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/verify-user?username=${username}`);
      


      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Server error. Please try again.' 
      };
    }
  },

  // Send OTP to user
  sendOTP: async (userId) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/send-otp`, { userId });
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to send OTP' 
      };
    }
  },

  // Verify OTP
  verifyOTP: async (userId, otp) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/verify-otp`, { userId, otp });
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Invalid OTP' 
      };
    }
  },

  // Reset password
  resetPassword: async (userId, newPassword) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/reset-password`, { 
        userId, 
        newPassword 
      });
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Failed to reset password' 
      };
    }
  }
};

// Components
const Alert = ({ type, message }) => (
  <div className={`flex items-center gap-2 p-4 rounded-xl mb-4 animate-slideIn ${
    type === 'error' 
      ? 'bg-gradient-to-r from-red-50 to-red-100 text-red-700 border-2 border-red-200 shadow-sm' 
      : 'bg-gradient-to-r from-green-50 to-green-100 text-green-700 border-2 border-green-200 shadow-sm'
  }`}>
    {type === 'error' ? <AlertCircle size={20} /> : <CheckCircle size={20} />}
    <span className="text-sm font-medium">{message}</span>
  </div>
);

const Modal = ({ title, message, onClose, showOTP }) => (
  <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 animate-fadeIn backdrop-blur-sm">
    <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl animate-scaleIn border border-gray-100">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mb-4 shadow-lg">
          <CheckCircle className="text-white" size={32} />
        </div>
        <h3 className="text-2xl font-bold mb-3 text-gray-800">{title}</h3>
        <p className="text-gray-600 mb-4">{message}</p>
        {showOTP && (
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6 my-6 shadow-inner">
            <p className="text-sm text-blue-600 mb-2 font-semibold uppercase tracking-wide">Your OTP Code</p>
            <p className="text-3xl font-bold text-blue-700 tracking-widest font-mono">{showOTP}</p>
            <div className="mt-3 flex items-center justify-center gap-2">
              <div className="h-1 w-8 bg-blue-300 rounded-full"></div>
              <div className="h-1 w-8 bg-blue-400 rounded-full"></div>
              <div className="h-1 w-8 bg-blue-500 rounded-full"></div>
            </div>
          </div>
        )}
        <button
          onClick={onClose}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          OK
        </button>
      </div>
    </div>
  </div>
);

const InputField = ({ icon: Icon, label, type = 'text', value, onChange, placeholder, disabled = false, error, showPasswordToggle = false }) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPasswordToggle ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="mb-5">
      <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Icon className={`transition-colors ${error ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-500'}`} size={20} />
        </div>
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full pl-12 pr-12 py-3.5 border-2 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all duration-300 font-medium ${
            disabled 
              ? 'bg-gray-50 cursor-not-allowed text-gray-600' 
              : 'bg-white hover:border-gray-400'
          } ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-100' : 'border-gray-300'}`}
        />
        {showPasswordToggle && !disabled && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1.5 flex items-center gap-1 animate-slideIn">
          <AlertCircle size={14} />
          {error}
        </p>
      )}
    </div>
  );
};

// Page 1: Username Verification
const UsernamePage = ({ onVerify }) => {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async () => {
    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await api.verifyUsername(username);
      if (response.success) {
        onVerify(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full relative z-10 animate-slideUp border border-gray-100">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-5 shadow-xl transform hover:scale-110 transition-transform duration-300">
            <Lock className="text-white" size={36} />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">Reset Password</h1>
          <p className="text-gray-600 font-medium">Enter your username to get started</p>
        </div>

        {error && <Alert type="error" message={error} />}

        <InputField
          icon={User}
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your username"
        />

        <button
          onClick={handleVerify}
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Verifying...
            </span>
          ) : 'Verify Username'}
        </button>

        <div className="mt-8 p-5 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200 shadow-inner">
          <p className="text-xs text-gray-600 mb-3 font-semibold uppercase tracking-wide">Demo Usernames</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setUsername('john_doe')}
              className="text-xs bg-white border-2 border-gray-300 px-4 py-2 rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 font-medium shadow-sm hover:shadow-md transform hover:scale-105"
            >
              john_doe
            </button>
            <button
              onClick={() => setUsername('jane_smith')}
              className="text-xs bg-white border-2 border-gray-300 px-4 py-2 rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 font-medium shadow-sm hover:shadow-md transform hover:scale-105"
            >
              jane_smith
            </button>
            <button
              onClick={() => setUsername('alice_wonder')}
              className="text-xs bg-white border-2 border-gray-300 px-4 py-2 rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 font-medium shadow-sm hover:shadow-md transform hover:scale-105"
            >
              alice_wonder
            </button>
            <button
              onClick={() => setUsername('bob_builder')}
              className="text-xs bg-white border-2 border-gray-300 px-4 py-2 rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 font-medium shadow-sm hover:shadow-md transform hover:scale-105"
            >
              bob_builder
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animate-slideIn { animation: slideIn 0.3s ease-out; }
        .animate-slideUp { animation: slideUp 0.5s ease-out; }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .animate-scaleIn { animation: scaleIn 0.3s ease-out; }
      `}</style>
    </div>
  );
};

// Page 2: User Details & Send OTP
const UserDetailsPage = ({ userData, onSendOTP }) => {
  const [showModal, setShowModal] = useState(false);

  const handleSendOTP = () => {
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    onSendOTP(userData.otp);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full relative z-10 animate-slideUp border border-gray-100">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mb-5 shadow-xl transform hover:scale-110 transition-transform duration-300">
            <CheckCircle className="text-white" size={36} />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-3">User Verified</h1>
          <p className="text-gray-600 font-medium">Review your details and send OTP</p>
        </div>

        <InputField
          icon={User}
          label="Username"
          value={userData.username}
          disabled
        />

        <InputField
          icon={Mail}
          label="Email"
          type="email"
          value={userData.email}
          disabled
        />

        <InputField
          icon={Phone}
          label="Phone Number"
          value={userData.phone}
          disabled
        />

        <button
          onClick={handleSendOTP}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 px-6 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Send OTP
        </button>

        {showModal && (
          <Modal
            title="OTP Sent Successfully"
            message="An OTP has been sent to your registered email and phone number."
            showOTP={userData.otp}
            onClose={handleModalClose}
          />
        )}
      </div>
    </div>
  );
};

// Page 3: Verify OTP
const VerifyOTPPage = ({ correctOTP, onVerify }) => {
  const [otp, setOTP] = useState('');
  const [error, setError] = useState('');

  const handleVerifyOTP = () => {
    if (!otp.trim()) {
      setError('Please enter OTP');
      return;
    }

    if (otp !== correctOTP) {
      setError('Invalid OTP. Please try again.');
      return;
    }

    onVerify();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-violet-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full relative z-10 animate-slideUp border border-gray-100">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl mb-5 shadow-xl transform hover:scale-110 transition-transform duration-300">
            <Lock className="text-white" size={36} />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-3">Verify OTP</h1>
          <p className="text-gray-600 font-medium">Enter the OTP sent to your email and phone</p>
        </div>

        {error && <Alert type="error" message={error} />}

        <InputField
          icon={Lock}
          label="Enter OTP"
          value={otp}
          onChange={(e) => setOTP(e.target.value)}
          placeholder="Enter 6-digit OTP"
          error={error}
        />

        <button
          onClick={handleVerifyOTP}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 px-6 rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Verify OTP
        </button>

        <p className="text-center text-sm text-gray-600 mt-6">
          Didn't receive OTP? <button className="text-purple-600 hover:text-purple-700 font-semibold hover:underline transition-all">Resend</button>
        </p>
      </div>
    </div>
  );
};

// Page 4: Create New Password
const CreatePasswordPage = ({ onComplete }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);

  const validatePassword = () => {
    const newErrors = {};

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validatePassword()) {
      setShowModal(true);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-1/3 w-80 h-80 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-10 right-1/3 w-80 h-80 bg-fuchsia-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full relative z-10 animate-slideUp border border-gray-100">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl mb-5 shadow-xl transform hover:scale-110 transition-transform duration-300">
            <Lock className="text-white" size={36} />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-3">Create New Password</h1>
          <p className="text-gray-600 font-medium">Enter your new password</p>
        </div>

        <InputField
          icon={Lock}
          label="New Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter new password"
          error={errors.password}
          showPasswordToggle={true}
        />

        <InputField
          icon={Lock}
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm new password"
          error={errors.confirmPassword}
          showPasswordToggle={true}
        />

        <div className="mb-6 p-5 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200 shadow-inner">
          <p className="text-xs text-gray-700 font-bold mb-3 uppercase tracking-wide">Password Requirements</p>
          <div className="space-y-2">
            <div className={`flex items-center gap-2 text-sm transition-all duration-300 ${password.length >= 8 ? 'text-green-600' : 'text-gray-500'}`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center ${password.length >= 8 ? 'bg-green-100' : 'bg-gray-100'}`}>
                {password.length >= 8 ? <CheckCircle size={14} className="text-green-600" /> : <div className="w-2 h-2 bg-gray-400 rounded-full"></div>}
              </div>
              <span className="font-medium">At least 8 characters</span>
            </div>
            <div className={`flex items-center gap-2 text-sm transition-all duration-300 ${password === confirmPassword && password ? 'text-green-600' : 'text-gray-500'}`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center ${password === confirmPassword && password ? 'bg-green-100' : 'bg-gray-100'}`}>
                {password === confirmPassword && password ? <CheckCircle size={14} className="text-green-600" /> : <div className="w-2 h-2 bg-gray-400 rounded-full"></div>}
              </div>
              <span className="font-medium">Passwords match</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-gradient-to-r from-rose-600 to-pink-600 text-white py-4 px-6 rounded-xl hover:from-rose-700 hover:to-pink-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Reset Password
        </button>

        {showModal && (
          <Modal
            title="Password Reset Successful!"
            message={`Your new password has been set successfully. You can now login with your new password.`}
            onClose={handleModalClose}
          />
        )}
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [currentPage, setCurrentPage] = useState('username');
  const [userData, setUserData] = useState(null);
  const [sentOTP, setSentOTP] = useState('');

  const handleUsernameVerify = (data) => {
    setUserData(data);
    setCurrentPage('userDetails');
  };

  const handleSendOTP = (otp) => {
    setSentOTP(otp);
    setCurrentPage('verifyOTP');
  };

  const handleOTPVerify = () => {
    setCurrentPage('createPassword');
  };

  const handlePasswordComplete = () => {
    setCurrentPage('success');
  };

  const handleRestart = () => {
    setCurrentPage('username');
    setUserData(null);
    setSentOTP('');
  };

  if (currentPage === 'username') {
    return <UsernamePage onVerify={handleUsernameVerify} />;
  }

  if (currentPage === 'userDetails') {
    return <UserDetailsPage userData={userData} onSendOTP={handleSendOTP} />;
  }

  if (currentPage === 'verifyOTP') {
    return <VerifyOTPPage correctOTP={sentOTP} onVerify={handleOTPVerify} />;
  }

  if (currentPage === 'createPassword') {
    return <CreatePasswordPage onComplete={handlePasswordComplete} />;
  }

  if (currentPage === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center relative z-10 animate-slideUp border border-gray-100">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full mb-6 shadow-2xl animate-scaleIn">
            <CheckCircle className="text-white" size={56} />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">All Done!</h1>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">
            Your password has been reset successfully. You can now login with your new credentials.
          </p>
          <button
            onClick={handleRestart}
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 px-8 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default App;
