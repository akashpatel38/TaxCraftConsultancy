import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = () => {
  const stats = [
    { number: '5000+', label: 'Happy Clients', icon: '👥' },
    { number: '15000+', label: 'Returns Filed', icon: '📄' },
    { number: '99.9%', label: 'Success Rate', icon: '✅' },
    { number: '10+', label: 'Years Experience', icon: '🏆' }
  ];

  const values = [
    {
      title: 'Integrity',
      description: 'We maintain the highest standards of professional integrity and ethical practices in all our services.',
      icon: '🛡️'
    },
    {
      title: 'Excellence',
      description: 'We strive for excellence in every aspect of our service delivery, ensuring accuracy and quality.',
      icon: '⭐'
    },
    {
      title: 'Innovation',
      description: 'We leverage cutting-edge technology to provide efficient and modern tax solutions.',
      icon: '💡'
    },
    {
      title: 'Client-Centric',
      description: 'Our clients are at the heart of everything we do. We prioritize their needs and satisfaction.',
      icon: '❤️'
    }
  ];

  const team = [
    {
      name: 'Rajesh Sharma',
      role: 'Founder & CEO',
      description: 'CA with 15+ years of experience in taxation and business consulting.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      qualifications: ['Chartered Accountant', 'Tax Expert', 'Business Consultant']
    },
    {
      name: 'Priya Patel',
      role: 'Head of Operations',
      description: 'Expert in GST compliance and business process optimization.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      qualifications: ['MBA Finance', 'GST Expert', 'Operations Manager']
    },
    {
      name: 'Amit Kumar',
      role: 'Senior Tax Consultant',
      description: 'Specialist in income tax planning and corporate taxation.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      qualifications: ['Chartered Accountant', 'Tax Planner', 'Corporate Expert']
    },
    {
      name: 'Sneha Gupta',
      role: 'Client Relations Manager',
      description: 'Dedicated to ensuring exceptional client experience and satisfaction.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      qualifications: ['MBA Marketing', 'Client Relations', 'Customer Success']
    }
  ];

  const milestones = [
    {
      year: '2014',
      title: 'Company Founded',
      description: 'Started with a vision to simplify tax compliance for businesses and individuals.'
    },
    {
      year: '2017',
      title: 'GST Implementation',
      description: 'Successfully helped 1000+ businesses transition to the new GST regime.'
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Launched our digital platform for seamless online tax services.'
    },
    {
      year: '2023',
      title: '5000+ Clients',
      description: 'Reached the milestone of serving over 5000 satisfied clients across India.'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-primary text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl lg:text-5xl font-heading font-bold mb-6">
                About <span className="text-accent-400">TaxCraftConsultancy</span>
              </h1>
              <p className="text-xl text-primary-100 mb-8 leading-relaxed">
                We are a team of experienced tax professionals dedicated to simplifying 
                your tax compliance journey. With years of expertise in GST, income tax, 
                and business solutions, we ensure accuracy, timeliness, and peace of mind.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/services"
                  className="bg-accent-500 hover:bg-accent-600 text-secondary-900 font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  Our Services
                </Link>
                <Link
                  to="/contact"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-700 font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 text-center"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional team meeting"
                className="rounded-xl shadow-2xl w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent rounded-xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-secondary-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding bg-gradient-secondary">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card p-8"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-2xl mb-6">
                🎯
              </div>
              <h2 className="text-2xl font-heading font-bold text-secondary-900 mb-4">
                Our Mission
              </h2>
              <p className="text-secondary-700 leading-relaxed">
                To simplify tax compliance and business processes for individuals and 
                organizations across India by providing expert, technology-driven solutions 
                that ensure accuracy, efficiency, and peace of mind. We strive to be the 
                most trusted partner in our clients' financial journey.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="card p-8"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl flex items-center justify-center text-2xl mb-6">
                🔮
              </div>
              <h2 className="text-2xl font-heading font-bold text-secondary-900 mb-4">
                Our Vision
              </h2>
              <p className="text-secondary-700 leading-relaxed">
                To become India's leading digital tax consultancy firm, empowering 
                businesses and individuals with innovative solutions that transform 
                complex tax processes into simple, transparent, and efficient experiences. 
                We envision a future where tax compliance is stress-free for everyone.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-secondary-900 mb-4">
                Our <span className="text-gradient">Values</span>
              </h2>
              <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
                The principles that guide everything we do
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center group hover:shadow-large transition-all duration-300"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-secondary-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-gradient-secondary">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-secondary-900 mb-4">
                Meet Our <span className="text-gradient">Team</span>
              </h2>
              <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
                Experienced professionals dedicated to your success
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6 text-center group hover:shadow-large transition-all duration-300"
              >
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent rounded-full"></div>
                </div>
                <h3 className="text-lg font-semibold text-secondary-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-secondary-600 text-sm mb-4">
                  {member.description}
                </p>
                <div className="space-y-1">
                  {member.qualifications.map((qual, idx) => (
                    <span
                      key={idx}
                      className="inline-block bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded-full mr-1 mb-1"
                    >
                      {qual}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-secondary-900 mb-4">
                Our <span className="text-gradient">Journey</span>
              </h2>
              <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
                Key milestones in our growth story
              </p>
            </motion.div>
          </div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${
                  index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'
                }`}>
                  <div className="card p-6">
                    <div className="text-2xl font-bold text-primary-600 mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                      {milestone.title}
                    </h3>
                    <p className="text-secondary-600">
                      {milestone.description}
                    </p>
                  </div>
                </div>
                
                <div className="w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                
                <div className="flex-1"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-gradient-secondary">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-secondary-900 mb-6">
                Why Choose <span className="text-gradient">Us</span>?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: 'Expert Team',
                    description: 'Certified professionals with years of experience in taxation and business consulting.'
                  },
                  {
                    title: 'Technology-Driven',
                    description: 'Modern digital platform for seamless and efficient service delivery.'
                  },
                  {
                    title: 'Transparent Pricing',
                    description: 'Clear, upfront pricing with no hidden costs or surprise charges.'
                  },
                  {
                    title: '24/7 Support',
                    description: 'Round-the-clock customer support to address your queries and concerns.'
                  },
                  {
                    title: 'Proven Track Record',
                    description: '99.9% success rate with thousands of satisfied clients across India.'
                  }
                ].map((point, index) => (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4"
                  >
                    <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h3 className="font-semibold text-secondary-900 mb-1">
                        {point.title}
                      </h3>
                      <p className="text-secondary-600">
                        {point.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Professional workspace"
                className="rounded-xl shadow-large w-full"
              />
            </motion.div>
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
              Ready to Work With Us?
            </h2>
            <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
              Join thousands of satisfied clients who trust us with their tax and business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-accent-500 hover:bg-accent-600 text-secondary-900 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                Get Started Today
              </Link>
              <Link
                to="/services"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-700 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;