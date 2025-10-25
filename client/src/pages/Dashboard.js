import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);

  // Mock data for demonstration
  const [dashboardData, setDashboardData] = useState({
    recentFilings: [
      {
        id: 1,
        type: 'GST Return',
        period: 'November 2024',
        status: 'Filed',
        date: '2024-12-10',
        amount: '₹45,000'
      },
      {
        id: 2,
        type: 'Income Tax Return',
        period: 'FY 2023-24',
        status: 'In Progress',
        date: '2024-12-08',
        amount: '₹2,50,000'
      },
      {
        id: 3,
        type: 'TDS Return',
        period: 'Q2 2024',
        status: 'Filed',
        date: '2024-12-05',
        amount: '₹15,000'
      }
    ],
    upcomingDeadlines: [
      {
        id: 1,
        title: 'GST Return Filing',
        date: '2024-12-20',
        priority: 'high',
        description: 'GSTR-3B for December 2024'
      },
      {
        id: 2,
        title: 'TDS Payment',
        date: '2024-12-25',
        priority: 'medium',
        description: 'TDS payment for November 2024'
      },
      {
        id: 3,
        title: 'Advance Tax',
        date: '2024-12-31',
        priority: 'high',
        description: 'Q3 Advance Tax Payment'
      }
    ],
    documents: [
      {
        id: 1,
        name: 'GST Certificate.pdf',
        type: 'GST',
        size: '2.4 MB',
        date: '2024-12-10'
      },
      {
        id: 2,
        name: 'ITR Acknowledgment.pdf',
        type: 'Income Tax',
        size: '1.8 MB',
        date: '2024-12-08'
      },
      {
        id: 3,
        name: 'TDS Certificate.pdf',
        type: 'TDS',
        size: '1.2 MB',
        date: '2024-12-05'
      }
    ],
    stats: {
      totalFilings: 24,
      pendingTasks: 3,
      completedThisMonth: 8,
      totalSavings: '₹1,25,000'
    }
  });

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'filed':
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'in progress':
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'overdue':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'low':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'filings', name: 'Filings', icon: '📄' },
    { id: 'deadlines', name: 'Deadlines', icon: '⏰' },
    { id: 'documents', name: 'Documents', icon: '📁' },
    { id: 'profile', name: 'Profile', icon: '👤' }
  ];

  const quickActions = [
    {
      title: 'File GST Return',
      description: 'Submit your monthly GST return',
      icon: '📋',
      color: 'bg-blue-500',
      link: '/services'
    },
    {
      title: 'Upload Documents',
      description: 'Upload tax documents for processing',
      icon: '📤',
      color: 'bg-green-500',
      link: '/upload'
    },
    {
      title: 'Schedule Consultation',
      description: 'Book a meeting with our experts',
      icon: '📅',
      color: 'bg-purple-500',
      link: '/contact'
    },
    {
      title: 'Download Reports',
      description: 'Access your tax reports and certificates',
      icon: '📥',
      color: 'bg-orange-500',
      link: '/reports'
    }
  ];

  return (
    <div className="min-h-screen pt-20 bg-gradient-secondary">
      <div className="container-custom section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl lg:text-4xl font-heading font-bold text-secondary-900 mb-2">
                Welcome back, <span className="text-gradient">{user?.name || 'User'}</span>!
              </h1>
              <p className="text-xl text-secondary-600">
                Manage your tax filings and stay on top of deadlines
              </p>
            </div>
            <div className="mt-4 lg:mt-0 flex space-x-4">
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {[
            {
              title: 'Total Filings',
              value: dashboardData.stats.totalFilings,
              icon: '📊',
              color: 'bg-blue-500'
            },
            {
              title: 'Pending Tasks',
              value: dashboardData.stats.pendingTasks,
              icon: '⏳',
              color: 'bg-yellow-500'
            },
            {
              title: 'Completed This Month',
              value: dashboardData.stats.completedThisMonth,
              icon: '✅',
              color: 'bg-green-500'
            },
            {
              title: 'Total Savings',
              value: dashboardData.stats.totalSavings,
              icon: '💰',
              color: 'bg-purple-500'
            }
          ].map((stat, index) => (
            <div key={stat.title} className="card p-6 hover:shadow-large transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-secondary-600 text-sm font-medium">{stat.title}</p>
                  <p className="text-2xl font-bold text-secondary-900 mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-white text-xl`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <div className="card p-2">
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'text-secondary-600 hover:bg-secondary-100'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span className="font-medium">{tab.name}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Quick Actions */}
              <div className="card p-6">
                <h2 className="text-xl font-semibold text-secondary-900 mb-6">
                  Quick Actions
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => (
                    <Link
                      key={action.title}
                      to={action.link}
                      className="p-4 border border-secondary-200 rounded-lg hover:shadow-md transition-all duration-300 group"
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                          {action.icon}
                        </div>
                        <div>
                          <h3 className="font-medium text-secondary-900 group-hover:text-primary-600 transition-colors">
                            {action.title}
                          </h3>
                          <p className="text-sm text-secondary-600 mt-1">
                            {action.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="card p-6">
                <h2 className="text-xl font-semibold text-secondary-900 mb-6">
                  Recent Activity
                </h2>
                <div className="space-y-4">
                  {dashboardData.recentFilings.slice(0, 3).map((filing) => (
                    <div key={filing.id} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                      <div>
                        <h3 className="font-medium text-secondary-900">{filing.type}</h3>
                        <p className="text-sm text-secondary-600">{filing.period}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(filing.status)}`}>
                          {filing.status}
                        </span>
                        <p className="text-sm text-secondary-600 mt-1">{filing.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'filings' && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-secondary-900">
                  Your Filings
                </h2>
                <Link
                  to="/services"
                  className="btn-primary"
                >
                  New Filing
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-secondary-200">
                      <th className="text-left py-3 px-4 font-medium text-secondary-700">Type</th>
                      <th className="text-left py-3 px-4 font-medium text-secondary-700">Period</th>
                      <th className="text-left py-3 px-4 font-medium text-secondary-700">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-secondary-700">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-secondary-700">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-secondary-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboardData.recentFilings.map((filing) => (
                      <tr key={filing.id} className="border-b border-secondary-100 hover:bg-secondary-50">
                        <td className="py-3 px-4">{filing.type}</td>
                        <td className="py-3 px-4">{filing.period}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(filing.status)}`}>
                            {filing.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">{filing.amount}</td>
                        <td className="py-3 px-4">{filing.date}</td>
                        <td className="py-3 px-4">
                          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'deadlines' && (
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-secondary-900 mb-6">
                Upcoming Deadlines
              </h2>
              <div className="space-y-4">
                {dashboardData.upcomingDeadlines.map((deadline) => (
                  <div key={deadline.id} className="p-4 border border-secondary-200 rounded-lg hover:shadow-md transition-all duration-300">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-medium text-secondary-900">{deadline.title}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(deadline.priority)}`}>
                            {deadline.priority.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-secondary-600 mb-2">{deadline.description}</p>
                        <p className="text-sm font-medium text-primary-600">{deadline.date}</p>
                      </div>
                      <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                        Take Action
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-secondary-900">
                  Your Documents
                </h2>
                <button className="btn-primary">
                  Upload Document
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {dashboardData.documents.map((doc) => (
                  <div key={doc.id} className="p-4 border border-secondary-200 rounded-lg hover:shadow-md transition-all duration-300">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        📄
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-secondary-900 mb-1">{doc.name}</h3>
                        <p className="text-sm text-secondary-600 mb-1">{doc.type}</p>
                        <div className="flex items-center justify-between text-xs text-secondary-500">
                          <span>{doc.size}</span>
                          <span>{doc.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex space-x-2">
                      <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                        Download
                      </button>
                      <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-secondary-900 mb-6">
                Profile Settings
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-medium text-secondary-900 mb-4">Personal Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={user?.name || ''}
                        className="input-field"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={user?.email || ''}
                        className="input-field"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        placeholder="Add phone number"
                        className="input-field"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-secondary-900 mb-4">Account Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-secondary-900">Email Notifications</h4>
                        <p className="text-sm text-secondary-600">Receive updates about your filings</p>
                      </div>
                      <input type="checkbox" className="w-5 h-5 text-primary-600" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-secondary-900">SMS Alerts</h4>
                        <p className="text-sm text-secondary-600">Get deadline reminders via SMS</p>
                      </div>
                      <input type="checkbox" className="w-5 h-5 text-primary-600" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-secondary-900">Two-Factor Authentication</h4>
                        <p className="text-sm text-secondary-600">Add extra security to your account</p>
                      </div>
                      <button className="text-primary-600 hover:text-primary-700 font-medium">
                        Enable
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;