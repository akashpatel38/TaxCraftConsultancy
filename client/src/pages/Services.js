import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Services = () => {
  const [activeService, setActiveService] = useState('gst');

  const services = {
    gst: {
      id: 'gst',
      title: 'GST Filing Services',
      subtitle: 'Comprehensive GST Solutions for Your Business',
      description: 'Expert GST filing and compliance services designed to keep your business compliant while maximizing your tax efficiency.',
      icon: '📊',
      gradient: 'from-blue-500 to-purple-600',
      features: [
        {
          title: 'Monthly GST Returns',
          description: 'GSTR-1, GSTR-3B filing with accuracy and timeliness',
          icon: '📅'
        },
        {
          title: 'Annual GST Returns',
          description: 'GSTR-9 and GSTR-9C preparation and filing',
          icon: '📋'
        },
        {
          title: 'GST Registration',
          description: 'New GST registration and cancellation services',
          icon: '📝'
        },
        {
          title: 'ITC Reconciliation',
          description: 'Input Tax Credit matching and reconciliation',
          icon: '🔄'
        },
        {
          title: 'GST Audit Support',
          description: 'Comprehensive audit assistance and compliance',
          icon: '🔍'
        },
        {
          title: 'E-way Bill',
          description: 'E-way bill generation and management',
          icon: '🚛'
        }
      ],
      pricing: [
        {
          name: 'Basic',
          price: '₹2,999',
          period: '/month',
          features: [
            'GSTR-1 Filing',
            'GSTR-3B Filing',
            'Basic Support',
            'Email Notifications'
          ],
          popular: false
        },
        {
          name: 'Standard',
          price: '₹4,999',
          period: '/month',
          features: [
            'All Basic Features',
            'ITC Reconciliation',
            'Priority Support',
            'Monthly Reports',
            'E-way Bill Support'
          ],
          popular: true
        },
        {
          name: 'Premium',
          price: '₹7,999',
          period: '/month',
          features: [
            'All Standard Features',
            'GST Audit Support',
            'Dedicated Manager',
            'Custom Reports',
            'Compliance Calendar'
          ],
          popular: false
        }
      ]
    },
    itr: {
      id: 'itr',
      title: 'Income Tax Return',
      subtitle: 'Professional ITR Filing Services',
      description: 'Expert income tax return preparation and filing services for individuals, businesses, and corporations.',
      icon: '💰',
      gradient: 'from-green-500 to-teal-600',
      features: [
        {
          title: 'ITR-1 to ITR-7 Filing',
          description: 'All types of income tax returns for different categories',
          icon: '📄'
        },
        {
          title: 'Tax Planning',
          description: 'Strategic tax planning to minimize your tax liability',
          icon: '📈'
        },
        {
          title: 'TDS Returns',
          description: 'TDS return filing and compliance management',
          icon: '💳'
        },
        {
          title: 'Refund Processing',
          description: 'Fast-track your income tax refund processing',
          icon: '💸'
        },
        {
          title: 'Notice Handling',
          description: 'Expert assistance with IT department notices',
          icon: '📮'
        },
        {
          title: 'Capital Gains',
          description: 'Capital gains calculation and optimization',
          icon: '📊'
        }
      ],
      pricing: [
        {
          name: 'Individual',
          price: '₹1,499',
          period: '/year',
          features: [
            'ITR Filing (ITR-1/2)',
            'Basic Tax Planning',
            'Email Support',
            'Refund Tracking'
          ],
          popular: false
        },
        {
          name: 'Business',
          price: '₹3,999',
          period: '/year',
          features: [
            'All Individual Features',
            'Business ITR (ITR-3/4)',
            'Advanced Tax Planning',
            'Notice Support',
            'Priority Processing'
          ],
          popular: true
        },
        {
          name: 'Corporate',
          price: '₹9,999',
          period: '/year',
          features: [
            'All Business Features',
            'Corporate ITR (ITR-6/7)',
            'Audit Support',
            'Dedicated Manager',
            'Custom Solutions'
          ],
          popular: false
        }
      ]
    },
    business: {
      id: 'business',
      title: 'Business Solutions',
      subtitle: 'Complete Business Setup & Compliance',
      description: 'End-to-end business solutions from registration to ongoing compliance for startups and established businesses.',
      icon: '🏢',
      gradient: 'from-orange-500 to-red-600',
      features: [
        {
          title: 'Company Registration',
          description: 'Private Limited, LLP, Partnership firm registration',
          icon: '🏛️'
        },
        {
          title: 'Trademark Registration',
          description: 'Protect your brand with trademark registration',
          icon: '™️'
        },
        {
          title: 'FSSAI License',
          description: 'Food business license and compliance',
          icon: '🍽️'
        },
        {
          title: 'Import Export Code',
          description: 'IEC registration for international trade',
          icon: '🌍'
        },
        {
          title: 'Digital Signature',
          description: 'Class 2 and Class 3 digital signature certificates',
          icon: '🔐'
        },
        {
          title: 'Annual Compliance',
          description: 'ROC filings, board resolutions, and compliance',
          icon: '📅'
        }
      ],
      pricing: [
        {
          name: 'Startup',
          price: '₹5,999',
          period: '/one-time',
          features: [
            'Company Registration',
            'Basic Compliance',
            'Digital Signature',
            'Bank Account Opening'
          ],
          popular: false
        },
        {
          name: 'Growth',
          price: '₹12,999',
          period: '/one-time',
          features: [
            'All Startup Features',
            'Trademark Registration',
            'FSSAI License',
            'GST Registration',
            '6 Months Support'
          ],
          popular: true
        },
        {
          name: 'Enterprise',
          price: '₹24,999',
          period: '/one-time',
          features: [
            'All Growth Features',
            'IEC Registration',
            'Annual Compliance',
            'Dedicated Manager',
            '12 Months Support'
          ],
          popular: false
        }
      ]
    }
  };

  const currentService = services[activeService];

  useEffect(() => {
    // Check if there's a hash in the URL and set active service
    const hash = window.location.hash.replace('#', '');
    if (hash && services[hash]) {
      setActiveService(hash);
    }
  }, [services]);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
              Our <span className="text-accent-400">Services</span>
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Comprehensive tax and business solutions designed to meet all your compliance needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Navigation */}
      <section className="py-8 bg-white border-b border-secondary-200">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-8">
            {Object.values(services).map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeService === service.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                }`}
              >
                <span className="text-xl">{service.icon}</span>
                <span>{service.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="section-padding bg-gradient-secondary">
        <div className="container-custom">
          <motion.div
            key={activeService}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Service Header */}
            <div className="text-center mb-16">
              <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${currentService.gradient} rounded-2xl text-3xl mb-6`}>
                {currentService.icon}
              </div>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-secondary-900 mb-4">
                {currentService.title}
              </h2>
              <h3 className="text-xl text-primary-600 font-semibold mb-4">
                {currentService.subtitle}
              </h3>
              <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
                {currentService.description}
              </p>
            </div>

            {/* Features Grid */}
            <div className="mb-16">
              <h3 className="text-2xl font-heading font-bold text-secondary-900 text-center mb-12">
                What's Included
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentService.features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="card p-6 text-center group hover:shadow-large transition-all duration-300"
                  >
                    <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h4 className="text-lg font-semibold text-secondary-900 mb-3">
                      {feature.title}
                    </h4>
                    <p className="text-secondary-600">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Pricing Section */}
            <div>
              <h3 className="text-2xl font-heading font-bold text-secondary-900 text-center mb-12">
                Choose Your Plan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {currentService.pricing.map((plan, index) => (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`card p-8 text-center relative ${
                      plan.popular
                        ? 'ring-2 ring-primary-500 shadow-large scale-105'
                        : ''
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                          Most Popular
                        </span>
                      </div>
                    )}
                    
                    <h4 className="text-xl font-semibold text-secondary-900 mb-4">
                      {plan.name}
                    </h4>
                    
                    <div className="mb-6">
                      <span className="text-3xl font-bold text-primary-600">
                        {plan.price}
                      </span>
                      <span className="text-secondary-600">{plan.period}</span>
                    </div>
                    
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center justify-center text-secondary-700">
                          <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Link
                      to="/contact"
                      className={`w-full inline-block py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                        plan.popular
                          ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-xl'
                          : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                      }`}
                    >
                      Get Started
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-secondary-900 mb-4">
              Our <span className="text-gradient">Process</span>
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Simple, transparent, and efficient process to get you started
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Consultation',
                description: 'Free consultation to understand your requirements'
              },
              {
                step: '02',
                title: 'Documentation',
                description: 'Gather necessary documents and information'
              },
              {
                step: '03',
                title: 'Processing',
                description: 'Expert processing and filing of your requirements'
              },
              {
                step: '04',
                title: 'Delivery',
                description: 'Timely delivery with ongoing support'
              }
            ].map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                  {process.title}
                </h3>
                <p className="text-secondary-600">
                  {process.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-primary text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
              Contact us today for a free consultation and let us handle your tax and business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-accent-500 hover:bg-accent-600 text-secondary-900 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                Contact Us Now
              </Link>
              <Link
                to="/signup"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-700 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Create Account
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;