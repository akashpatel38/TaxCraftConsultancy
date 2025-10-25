import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    businessType: '',
    agreeToTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { name, email, password, confirmPassword, phone, businessType, agreeToTerms } = formData;
  const { register, isAuthenticated, error, clearErrors } = useAuth();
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
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const validateForm = () => {
    if (!name || !email || !password || !confirmPassword) {
      toast.error('Please fill in all required fields');
      return false;
    }

    if (name.length < 2) {
      toast.error('Name must be at least 2 characters');
      return false;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return false;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return false;
    }

    if (!agreeToTerms) {
      toast.error('Please agree to the terms and conditions');
      return false;
    }

    return true;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    const userData = {
      name,
      email,
      password,
      phone,
      businessType
    };
    
    await register(userData);
    setLoading(false);
  };

  const benefits = [
    {
      icon: '⚡',
      title: 'Fast Processing',
      description: 'Quick turnaround time for all your tax filings'
    },
    {
      icon: '🎯',
      title: 'Expert Support',
      description: 'Dedicated support from certified tax professionals'
    },
    {
      icon: '📊',
      title: 'Real-time Tracking',
      description: 'Monitor your filing status and deadlines'
    },
    {
      icon: '💰',
      title: 'Competitive Pricing',
      description: 'Transparent pricing with no hidden charges'
    }
  ];

  const businessTypes = [
    'Individual/Freelancer',
    'Sole Proprietorship',
    'Partnership',
    'Private Limited Company',
    'Public Limited Company',
    'LLP (Limited Liability Partnership)',
    'Trust/NGO',
    'Other'
  ];

  return (
    <div className="min-h-screen pt-20 bg-gradient-secondary">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="text-center lg:text-left mb-8">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-secondary-900 mb-4">
                Join <span className="text-gradient">TaxCraftConsultancy</span>
              </h2>
              <p className="text-xl text-secondary-600 mb-8">
                Create your account and experience hassle-free tax management 
                with our expert team and cutting-edge technology.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="card p-6 text-center lg:text-left hover:shadow-large transition-all duration-300"
                >
                  <div className="text-3xl mb-3">{benefit.icon}</div>
                  <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-secondary-600 text-sm">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Success Stories */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="card p-6 bg-gradient-to-r from-primary-50 to-accent-50"
            >
              <h3 className="text-lg font-semibold text-secondary-900 mb-4">
                Join 5000+ Satisfied Clients
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <img
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&q=80"
                    alt="Client"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm text-secondary-700 italic">
                      "Seamless GST filing experience. Highly recommended!"
                    </p>
                    <span className="text-xs text-secondary-600">- Priya Patel, Mumbai</span>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=50&q=80"
                    alt="Client"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm text-secondary-700 italic">
                      "Professional service and timely delivery. Great team!"
                    </p>
                    <span className="text-xs text-secondary-600">- Amit Kumar, Delhi</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Signup Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="card p-8 max-w-md mx-auto lg:mx-0">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-heading font-bold text-secondary-900 mb-2">
                  Create Account
                </h1>
                <p className="text-secondary-600">
                  Start your journey with TaxCraftConsultancy
                </p>
              </div>

              <form onSubmit={onSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-secondary-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={name}
                    onChange={onChange}
                    required
                    className="input-field"
                    placeholder="Enter your full name"
                    autoComplete="name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-2">
                    Email Address *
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
                  <label htmlFor="phone" className="block text-sm font-medium text-secondary-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={phone}
                    onChange={onChange}
                    className="input-field"
                    placeholder="Enter your phone number"
                    autoComplete="tel"
                  />
                </div>

                <div>
                  <label htmlFor="businessType" className="block text-sm font-medium text-secondary-700 mb-2">
                    Business Type
                  </label>
                  <select
                    id="businessType"
                    name="businessType"
                    value={businessType}
                    onChange={onChange}
                    className="input-field"
                  >
                    <option value="">Select your business type</option>
                    {businessTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-secondary-700 mb-2">
                    Password *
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
                      placeholder="Create a password"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-500 hover:text-secondary-700 transition-colors"
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                  <p className="text-xs text-secondary-500 mt-1">
                    Password must be at least 6 characters
                  </p>
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-secondary-700 mb-2">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={confirmPassword}
                      onChange={onChange}
                      required
                      className="input-field pr-12"
                      placeholder="Confirm your password"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-500 hover:text-secondary-700 transition-colors"
                    >
                      {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="agreeToTerms"
                    name="agreeToTerms"
                    checked={agreeToTerms}
                    onChange={onChange}
                    required
                    className="w-4 h-4 text-primary-600 border-secondary-300 rounded focus:ring-primary-500 mt-1"
                  />
                  <label htmlFor="agreeToTerms" className="ml-2 text-sm text-secondary-600">
                    I agree to the{' '}
                    <Link to="/terms" className="text-primary-600 hover:text-primary-700 transition-colors">
                      Terms of Service
                    </Link>
                    {' '}and{' '}
                    <Link to="/privacy" className="text-primary-600 hover:text-primary-700 transition-colors">
                      Privacy Policy
                    </Link>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="loading-spinner mr-2"></div>
                      Creating account...
                    </div>
                  ) : (
                    'Create Account'
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-secondary-600">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
                  >
                    Sign in here
                  </Link>
                </p>
              </div>

              {/* Social Signup Options */}
              <div className="mt-8">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-secondary-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-secondary-500">Or sign up with</span>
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
        </div>
      </div>

      {/* Security & Trust Indicators */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="container-custom pb-8"
      >
        <div className="card p-6 max-w-4xl mx-auto bg-gradient-to-r from-primary-50 to-accent-50">
          <div className="text-center mb-4">
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">
              Your Data is Safe & Secure
            </h3>
            <p className="text-sm text-secondary-600">
              We use industry-standard security measures to protect your information
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center">
              <span className="text-2xl mb-2">🔒</span>
              <span className="text-sm font-medium text-secondary-900">SSL Encryption</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl mb-2">🛡️</span>
              <span className="text-sm font-medium text-secondary-900">Data Protection</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl mb-2">✅</span>
              <span className="text-sm font-medium text-secondary-900">Verified Platform</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl mb-2">🏆</span>
              <span className="text-sm font-medium text-secondary-900">Trusted by 5000+</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;