import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { useAuthStore } from '../store/authStore';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [storedPassword, setStoredPassword] = useState<string | null>(null);
  const [storedEmail, setStoredEmail] = useState<string | null>(null);
  const [isClosing, setIsClosing] = useState(false); // New state for closing transition
  
  const navigate = useNavigate(); // Initialize navigate hook
  const login = useAuthStore((state) => state.login);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isLogin) {
      // Login logic
      if (email === storedEmail && password === storedPassword) {
        login({
          id: '1',
          name: 'User',
          email,
          addresses: [],
        });
        setSuccessMessage('Logged in successfully!');
        setErrorMessage('');
        setTimeout(() => {
          setIsClosing(true); // Start the close transition
          setTimeout(() => {
            navigate('/'); // Navigate to the home page after successful login
            onClose(); // Close the modal
          }, 500); // Delay before closing to allow for the fade-out effect
        }, 1000); // Delay for a smooth transition
      } else {
        setErrorMessage('Incorrect email or password.');
        setSuccessMessage('');
      }
    } else {
      // Signup logic
      setStoredEmail(email);
      setStoredPassword(password);
      login({
        id: '1',
        name,
        email,
        addresses: [],
      });
      setSuccessMessage('Sign up successful! Now you can log in.');
      setErrorMessage('');
      setTimeout(() => {
        setIsLogin(true); // Automatically switch to login form after successful signup
      }, 1000); // Delay for a smooth transition
    }
  };

  const handleClose = () => {
    onClose(); // Close the modal without any action
    setSuccessMessage(''); // Reset success message
    setErrorMessage('');   // Reset error message
  };

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 transition-opacity ${
        isClosing ? 'opacity-0' : 'opacity-100'
      }`} // Added opacity transition for fade-out effect
    >
      <div className="bg-white rounded-lg p-8 max-w-md w-full shadow-xl">
        <h2 className="text-2xl font-serif text-amber-900 mb-6 text-center">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        {successMessage && (
          <div className="bg-green-200 text-green-800 p-4 rounded-md mb-4">
            {successMessage}
          </div>
        )}
        {errorMessage && (
          <div className="bg-red-200 text-red-800 p-4 rounded-md mb-4">
            {errorMessage}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-amber-900 mb-1">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 rounded-md bg-white text-amber-900 border border-amber-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-colors"
                required
                placeholder="Enter your name"
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-amber-900 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-white text-amber-900 border border-amber-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-colors"
              required
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-amber-900 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-md bg-white text-amber-900 border border-amber-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-colors"
              required
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-amber-700 text-white py-3 rounded-md hover:bg-amber-600 transition-colors font-medium mt-6"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>
        <div className="flex justify-between mt-4">
          <button
            onClick={handleClose}
            className="text-amber-900 font-medium hover:text-amber-600 transition-colors"
          >
            Close
          </button>
          <p className="text-center text-amber-700">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-amber-900 font-medium hover:text-amber-600 transition-colors"
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
