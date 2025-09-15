import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Users, Building2 } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    type: 'athlete'
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email Us",
      details: "support@rootd.com",
      description: "Get in touch for general inquiries"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Call Us",
      details: "(555) 123-4567",
      description: "Monday - Friday, 9AM - 6PM EST"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Visit Us",
      details: "123 College Ave, University City",
      description: "Our headquarters location"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Business Hours",
      details: "Mon - Fri: 9AM - 6PM EST",
      description: "We're here to help during business hours"
    }
  ];

  const faqItems = [
    {
      question: "How does the personality matching work?",
      answer: "Our advanced algorithm analyzes your personality test responses and matches you with businesses that share similar values, interests, and communication styles."
    },
    {
      question: "Is Rootd free for athletes?",
      answer: "Yes! Rootd is completely free for college athletes. We believe in empowering athletes without any barriers to entry."
    },
    {
      question: "What types of partnerships are available?",
      answer: "Partnerships range from social media collaborations and brand ambassadorships to community event participation and product endorsements."
    },
    {
      question: "How do I get started as a business?",
      answer: "Contact us through this form or email us directly. We'll schedule a consultation to discuss your goals and how Rootd can help you connect with the right athletes."
    },
    {
      question: "What makes Rootd different from other NIL platforms?",
      answer: "We focus on personality-based matching and authentic local connections rather than just follower counts or popularity metrics."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us - Rootd</title>
        <meta name="description" content="Get in touch with Rootd for questions about athlete partnerships, business opportunities, or platform support." />
      </Helmet>

      {/* Hero Section */}
      <section className="gradient-bg hero-pattern section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-shadow">
              Get in Touch
            </h1>
            <p className="text-xl text-cream/90 max-w-3xl mx-auto leading-relaxed">
              Have questions about partnerships, need support, or want to learn more about Rootd? 
              We're here to help you succeed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-cream p-8 rounded-3xl"
            >
              <h2 className="text-2xl font-bold text-forest-green mb-6">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact Type */}
                <div>
                  <label className="block text-sm font-medium text-forest-green mb-3">
                    I am a...
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => handleInputChange('type', 'athlete')}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        formData.type === 'athlete'
                          ? 'border-medium-green bg-medium-green/10 text-medium-green'
                          : 'border-gray-300 hover:border-medium-green/50'
                      }`}
                    >
                      <Users className="h-6 w-6 mx-auto mb-2" />
                      <span className="font-medium">Athlete</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInputChange('type', 'business')}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        formData.type === 'business'
                          ? 'border-medium-green bg-medium-green/10 text-medium-green'
                          : 'border-gray-300 hover:border-medium-green/50'
                      }`}
                    >
                      <Building2 className="h-6 w-6 mx-auto mb-2" />
                      <span className="font-medium">Business</span>
                    </button>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-forest-green mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medium-green focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-forest-green mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medium-green focus:border-transparent"
                    placeholder="Enter your email address"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-forest-green mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medium-green focus:border-transparent"
                  >
                    <option value="">Select a subject</option>
                    <option value="partnership">Partnership Inquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="general">General Question</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-forest-green mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medium-green focus:border-transparent resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-medium-green text-white py-3 px-6 rounded-lg hover:bg-forest-green transition-colors font-medium flex items-center justify-center space-x-2"
                >
                  <Send className="h-5 w-5" />
                  <span>Send Message</span>
                </button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold text-forest-green mb-6">Contact Information</h2>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="bg-medium-green/10 p-3 rounded-lg">
                        <div className="text-medium-green">
                          {info.icon}
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-forest-green mb-1">
                          {info.title}
                        </h3>
                        <p className="text-lg font-medium text-forest-green mb-1">
                          {info.details}
                        </p>
                        <p className="text-forest-green/70 text-sm">
                          {info.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-cream p-6 rounded-2xl">
                <h3 className="text-lg font-semibold text-forest-green mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={() => window.location.href = '/personality-test'}
                    className="w-full text-left p-3 bg-white rounded-lg hover:bg-medium-green/10 transition-colors flex items-center space-x-3"
                  >
                    <MessageCircle className="h-5 w-5 text-medium-green" />
                    <span className="text-forest-green">Take Personality Test</span>
                  </button>
                  <button
                    onClick={() => window.location.href = '/business-partners'}
                    className="w-full text-left p-3 bg-white rounded-lg hover:bg-medium-green/10 transition-colors flex items-center space-x-3"
                  >
                    <Building2 className="h-5 w-5 text-medium-green" />
                    <span className="text-forest-green">Browse Business Partners</span>
                  </button>
                  <button
                    onClick={() => window.location.href = '/athlete-profile'}
                    className="w-full text-left p-3 bg-white rounded-lg hover:bg-medium-green/10 transition-colors flex items-center space-x-3"
                  >
                    <Users className="h-5 w-5 text-medium-green" />
                    <span className="text-forest-green">Create Athlete Profile</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-forest-green mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-forest-green/80">
              Find answers to common questions about Rootd and our platform.
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-lg"
              >
                <h3 className="text-lg font-semibold text-forest-green mb-3">
                  {item.question}
                </h3>
                <p className="text-forest-green/80 leading-relaxed">
                  {item.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-bg section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-cream/90 mb-8 leading-relaxed">
              Join hundreds of athletes and businesses who are already building 
              meaningful partnerships through Rootd.
            </p>
            <button
              onClick={() => window.location.href = '/personality-test'}
              className="bg-white text-forest-green px-8 py-4 rounded-lg font-semibold hover:bg-cream transition-colors"
            >
              Start Your Journey
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Contact;