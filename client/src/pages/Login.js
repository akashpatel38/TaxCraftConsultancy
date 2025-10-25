import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { email, password } = formData;
  const { login, isAuthenticated, error, clearErrors } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }

    if (error) {
      toast.error(error);
      clearErrors();
    }
  }, [isAuthenticated, error, navigate, clearErrors]);

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    await login(formData);
    setLoading(false);
  };

  const features = [
    {
      icon: '🔒',
      title: 'Secure Access',
      description: 'Your data is protected with industry-standard encryption'
    },
    {
      icon: '📊',
      title: 'Dashboard',
      description: 'Track your tax filings and business documents'
    },
    {
      icon: '📱',
      title: 'Mobile Friendly',
      description: 'Access your account from any device, anywhere'
    },
    {
      icon: '🔔',
      title: 'Notifications',
      description: 'Get updates on your tax deadlines and submissions'
    }
  ];

  return (
    <div className="min-h-screen pt-20 bg-gradient-secondary">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="card p-8 max-w-md mx-auto lg:mx-0">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-heading font-bold text-secondary-900 mb-2">
                  Welcome Back
                </h1>
                <p className="text-secondary-600">
                  Sign in to access your TaxCraft dashboard
                </p>
              </div>

              <form onSubmit={onSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={onChange}
                    required
                    className="input-field"
                    placeholder="Enter your email"
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-secondary-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={password}
                      onChange={onChange}
                      required
                      className="input-field pr-12"
                      placeholder="Enter your password"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-500 hover:text-secondary-700 transition-colors"
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500"
                    />
                    <span className="ml-2 text-sm text-secondary-600">Remember me</span>
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-sm text-primary-600 hover:text-primary-700 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="loading-spinner mr-2"></div>
                      Signing in...
                    </div>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-secondary-600">
                  Don't have an account?{' '}
                  <Link
                    to="/signup"
                    className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
                  >
                    Sign up here
                  </Link>
                </p>
              </div>

              {/* Social Login Options */}
              <div className="mt-8">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-secondary-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-secondary-500">Or continue with</span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    className="w-full inline-flex justify-center py-2 px-4 border border-secondary-300 rounded-md shadow-sm bg-white text-sm font-medium text-secondary-500 hover:bg-secondary-50 transition-colors"
                  >
                    <span className="mr-2">📧</span>
                    Google
                  </button>
                  <button
                    type="button"
                    className="w-full inline-flex justify-center py-2 px-4 border border-secondary-300 rounded-md shadow-sm bg-white text-sm font-medium text-secondary-500 hover:bg-secondary-50 transition-colors"
                  >
                    <span className="mr-2">💼</span>
                    LinkedIn
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Features & Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="text-center lg:text-left mb-8">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-secondary-900 mb-4">
                Access Your <span className="text-gradient">Tax Dashboard</span>
              </h2>
              <p className="text-xl text-secondary-600 mb-8">
                Manage your tax filings, track submissions, and stay updated with 
                deadlines all in one secure place.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="card p-6 text-center lg:text-left hover:shadow-large transition-all duration-300"
                >
                  <div className="text-3xl mb-3">{feature.icon}</div>
                  <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-600 text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Testimonial */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-8 card p-6 bg-gradient-to-r from-primary-50 to-accent-50"
            >
              <div className="flex items-start space-x-4">
                <img
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                  alt="Client testimonial"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-secondary-700 italic mb-2">
                    "TaxCraftConsultancy made my GST filing so simple. Their online 
                    platform is user-friendly and their support team is excellent!"
                  </p>
                  <div className="text-sm">
                    <span className="font-semibold text-secondary-900">Rahul Sharma</span>
                    <span className="text-secondary-600"> - Business Owner</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Security Badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-6 flex items-center justify-center lg:justify-start space-x-4 text-sm text-secondary-600"
            >
              <div className="flex items-center space-x-2">
                <span className="text-green-500">🔒</span>
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-blue-500">🛡️</span>
                <span>Data Protected</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-purple-500">✅</span>
                <span>Verified Platform</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Demo Credentials */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="container-custom pb-8"
      >
        <div className="card p-6 max-w-md mx-auto bg-gradient-to-r from-accent-50 to-primary-50">
          <h3 className="text-lg font-semibold text-secondary-900 mb-3 text-center">
            Demo Credentials
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-secondary-600">Email:</span>
              <span className="font-mono text-secondary-900">demo@taxcraft.com</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary-600">Password:</span>
              <span className="font-mono text-secondary-900">demo123</span>
            </div>
          </div>
          <p className="text-xs text-secondary-500 mt-3 text-center">
            Use these credentials to explore the dashboard
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;