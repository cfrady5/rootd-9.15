import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Building2, MapPin, Users, Star, ArrowRight, Filter, Search } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const BusinessPartners = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'fitness', name: 'Fitness & Health' },
    { id: 'food', name: 'Food & Dining' },
    { id: 'retail', name: 'Retail & Fashion' },
    { id: 'tech', name: 'Technology' },
    { id: 'service', name: 'Community Service' }
  ];

  const businesses = [
    {
      id: 1,
      name: "FitLife Gym & Wellness",
      category: "fitness",
      location: "Downtown Campus Area",
      description: "Premier fitness facility focused on athlete training and community wellness programs.",
      rating: 4.8,
      partnerships: 15,
      image: "Modern fitness gym with state-of-the-art equipment and athletes training",
      values: ["Health & Wellness", "Community", "Excellence"],
      opportunities: ["Brand Ambassador", "Workout Content", "Community Events"]
    },
    {
      id: 2,
      name: "Green Eats Café",
      category: "food",
      location: "University District",
      description: "Sustainable, locally-sourced café committed to healthy eating and environmental responsibility.",
      rating: 4.9,
      partnerships: 8,
      image: "Cozy sustainable café with fresh healthy food and eco-friendly atmosphere",
      values: ["Sustainability", "Health", "Local Community"],
      opportunities: ["Social Media Content", "Nutrition Partnership", "Event Hosting"]
    },
    {
      id: 3,
      name: "TechStart Innovations",
      category: "tech",
      location: "Innovation District",
      description: "Cutting-edge tech startup developing apps for student athletes and sports analytics.",
      rating: 4.7,
      partnerships: 12,
      image: "Modern tech office with young professionals working on innovative projects",
      values: ["Innovation", "Youth Empowerment", "Technology"],
      opportunities: ["Product Testing", "Tech Ambassador", "Content Creation"]
    },
    {
      id: 4,
      name: "Campus Threads",
      category: "retail",
      location: "Main Street",
      description: "Trendy clothing store specializing in athletic wear and sustainable fashion for students.",
      rating: 4.6,
      partnerships: 20,
      image: "Stylish clothing store with athletic wear and sustainable fashion displays",
      values: ["Style", "Sustainability", "Student Life"],
      opportunities: ["Fashion Ambassador", "Style Content", "Campus Events"]
    },
    {
      id: 5,
      name: "Community Impact Center",
      category: "service",
      location: "City Center",
      description: "Non-profit organization focused on youth mentoring and community development programs.",
      rating: 5.0,
      partnerships: 25,
      image: "Community center with volunteers and youth engaged in mentoring activities",
      values: ["Community Service", "Youth Development", "Social Impact"],
      opportunities: ["Mentorship Programs", "Community Events", "Advocacy"]
    },
    {
      id: 6,
      name: "Fuel Station Smoothies",
      category: "food",
      location: "Athletic Complex",
      description: "High-performance nutrition bar specializing in smoothies and supplements for athletes.",
      rating: 4.8,
      partnerships: 18,
      image: "Modern smoothie bar with fresh ingredients and athletic nutrition focus",
      values: ["Athletic Performance", "Nutrition", "Health"],
      opportunities: ["Nutrition Ambassador", "Recipe Development", "Training Content"]
    }
  ];

  const filteredBusinesses = businesses.filter(business => {
    const matchesSearch = business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         business.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || business.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleConnect = (businessName) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const handleLearnMore = (businessName) => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>Business Partners - Rootd</title>
        <meta name="description" content="Discover local business partnership opportunities that align with your values and interests." />
      </Helmet>

      <section className="min-h-screen bg-gradient-to-br from-cream to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-forest-green mb-4">
              Business Partners
            </h1>
            <p className="text-xl text-forest-green/80 max-w-3xl mx-auto">
              Discover local businesses that share your values and are looking for authentic partnerships with college athletes.
            </p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-6 rounded-2xl shadow-lg mb-12"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search businesses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medium-green focus:border-transparent"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medium-green focus:border-transparent appearance-none bg-white"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>

          {/* Business Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBusinesses.map((business, index) => (
              <motion.div
                key={business.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover"
              >
                {/* Business Image */}
                <div className="h-48 bg-gray-200 relative overflow-hidden">
                  <img  
                    className="w-full h-full object-cover" 
                    alt={`${business.name} storefront`}
                   src="https://images.unsplash.com/photo-1697256200022-f61abccad430" />
                  <div className="absolute top-4 right-4 bg-white/90 px-2 py-1 rounded-full flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{business.rating}</span>
                  </div>
                </div>

                {/* Business Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-forest-green">{business.name}</h3>
                    <div className="bg-medium-green/10 p-2 rounded-lg">
                      <Building2 className="h-5 w-5 text-medium-green" />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-forest-green/60 mb-3">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{business.location}</span>
                  </div>

                  <p className="text-forest-green/80 text-sm mb-4 leading-relaxed">
                    {business.description}
                  </p>

                  {/* Values */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-forest-green mb-2">Values:</h4>
                    <div className="flex flex-wrap gap-1">
                      {business.values.map((value, idx) => (
                        <span
                          key={idx}
                          className="bg-cream text-forest-green px-2 py-1 rounded-full text-xs"
                        >
                          {value}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Opportunities */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-forest-green mb-2">Opportunities:</h4>
                    <div className="space-y-1">
                      {business.opportunities.map((opportunity, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-medium-green rounded-full"></div>
                          <span className="text-xs text-forest-green/70">{opportunity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-6 text-sm">
                    <div className="flex items-center space-x-1 text-forest-green/60">
                      <Users className="h-4 w-4" />
                      <span>{business.partnerships} partnerships</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleConnect(business.name)}
                      className="flex-1 bg-medium-green text-white py-2 px-4 rounded-lg hover:bg-forest-green transition-colors text-sm font-medium"
                    >
                      Connect
                    </button>
                    <button
                      onClick={() => handleLearnMore(business.name)}
                      className="flex items-center justify-center px-4 py-2 border border-medium-green text-medium-green rounded-lg hover:bg-medium-green hover:text-white transition-colors"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* No Results */}
          {filteredBusinesses.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md mx-auto">
                <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-forest-green mb-2">No businesses found</h3>
                <p className="text-forest-green/60">
                  Try adjusting your search terms or category filter.
                </p>
              </div>
            </motion.div>
          )}

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-medium-green to-forest-green rounded-3xl p-8 md:p-12 text-center mt-16"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Find Your Perfect Match?
            </h2>
            <p className="text-cream/90 text-lg mb-8 max-w-2xl mx-auto">
              Take our personality test to get personalized business recommendations that align with your values and interests.
            </p>
            <button
              onClick={() => window.location.href = '/personality-test'}
              className="bg-white text-forest-green px-8 py-4 rounded-lg font-semibold hover:bg-cream transition-colors inline-flex items-center space-x-2"
            >
              <span>Take Personality Test</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default BusinessPartners;