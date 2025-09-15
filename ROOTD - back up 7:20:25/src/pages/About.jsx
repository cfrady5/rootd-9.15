import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Target, Heart, Users, Lightbulb, Award, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

const About = () => {
  const { user } = useAuth();

  const values = [
    {
      icon: <Heart className="h-8 w-8 text-medium-green" />,
      title: "Authentic Connections",
      description: "We believe in genuine partnerships built on shared values and mutual respect, not just transactions."
    },
    {
      icon: <Users className="h-8 w-8 text-medium-green" />,
      title: "Community First",
      description: "Strengthening local communities by connecting athletes with businesses that care about their neighborhoods."
    },
    {
      icon: <Target className="h-8 w-8 text-medium-green" />,
      title: "Personalized Matching",
      description: "Our advanced personality assessment ensures meaningful connections that align with individual values and interests."
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-medium-green" />,
      title: "Innovation",
      description: "Pioneering new ways to create value for both athletes and businesses through technology and data insights."
    }
  ];

  const team = [
    {
      name: "Sarah Mitchell",
      role: "CEO & Founder",
      bio: "Former college athlete turned entrepreneur with a passion for connecting communities.",
      image: "Professional headshot of female CEO with confident smile in business attire"
    },
    {
      name: "Marcus Johnson",
      role: "CTO",
      bio: "Tech innovator specializing in AI-driven matching algorithms and user experience design.",
      image: "Professional headshot of male CTO with friendly expression in casual business attire"
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Partnerships",
      bio: "Expert in building relationships between athletes and businesses with 10+ years in sports marketing.",
      image: "Professional headshot of female partnerships director with warm smile"
    },
    {
      name: "David Chen",
      role: "Head of Product",
      bio: "Product strategist focused on creating intuitive experiences for athletes and business partners.",
      image: "Professional headshot of male product director with thoughtful expression"
    }
  ];

  const stats = [
    { number: "500+", label: "Athletes Connected", icon: <Users className="h-6 w-6 text-medium-green" /> },
    { number: "200+", label: "Business Partners", icon: <Globe className="h-6 w-6 text-medium-green" /> },
    { number: "50+", label: "Universities", icon: <Award className="h-6 w-6 text-medium-green" /> },
    { number: "95%", label: "Satisfaction Rate", icon: <Target className="h-6 w-6 text-medium-green" /> }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Rootd</title>
        <meta name="description" content="Learn about Rootd's mission to connect college athletes with authentic local business partnerships through personality-based matching." />
      </Helmet>

      {/* Hero Section */}
      <section className="hero-pattern section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-shadow">
                About Rootd
              </h1>
              <p className="text-xl text-cream/90 mb-8 leading-relaxed">
                We're revolutionizing how college athletes connect with local businesses, 
                creating authentic partnerships that benefit both athletes and their communities.
              </p>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h3 className="text-lg font-semibold text-white mb-3">Our Mission</h3>
                <p className="text-cream/90">
                  To empower college athletes with meaningful NIL opportunities while helping 
                  local businesses build authentic connections with passionate young leaders.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img 
                className="rounded-2xl shadow-2xl w-full h-96 object-cover" 
                alt="Team collaboration and community engagement" src="https://images.unsplash.com/photo-1651009188116-bb5f80eaf6aa" />
              <div className="absolute -bottom-6 -left-6 bg-medium-green rounded-2xl p-6 text-white">
                <div className="text-2xl font-bold">2024</div>
                <div className="text-sm">Founded</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-dark-green/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-medium-green/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-medium-green mb-2">
                  {stat.number}
                </div>
                <div className="text-cream font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Values
            </h2>
            <p className="text-xl text-cream/80 max-w-3xl mx-auto">
              These core principles guide everything we do and shape how we build relationships 
              between athletes and businesses.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-dark-green/50 p-8 rounded-2xl shadow-lg card-hover border border-cream/10"
              >
                <div className="bg-medium-green/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-cream/80 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-dark-green/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-cream/80 leading-relaxed">
                <p>
                  Rootd was born from a simple observation: college athletes and local businesses 
                  both wanted authentic connections, but lacked an effective way to find each other.
                </p>
                <p>
                  As former college athletes ourselves, we experienced firsthand the challenges of 
                  finding meaningful NIL opportunities that aligned with our values. Too often, 
                  partnerships felt transactional rather than authentic.
                </p>
                <p>
                  We envisioned a platform that would change this dynamic—one that uses personality 
                  insights and shared values to create genuine connections between athletes and 
                  businesses that truly care about their communities.
                </p>
                <p>
                  Today, Rootd is proud to facilitate hundreds of meaningful partnerships that 
                  benefit athletes, businesses, and communities across the country.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img 
                className="rounded-2xl shadow-xl w-full h-96 object-cover" 
                alt="College athletes and business owners collaborating" src="https://images.unsplash.com/photo-1686771416282-3888ddaf249b" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-cream/80 max-w-3xl mx-auto">
              Passionate individuals dedicated to creating meaningful connections between 
              athletes and businesses.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-dark-green/50 rounded-2xl shadow-lg overflow-hidden card-hover border border-cream/10"
              >
                <div className="h-64 bg-dark-green">
                  <img 
                    className="w-full h-full object-cover" 
                    alt={`${member.name} professional headshot`} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {member.name}
                  </h3>
                  <div className="text-medium-green font-medium mb-3">
                    {member.role}
                  </div>
                  <p className="text-cream/80 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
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
              Join the Rootd Community
            </h2>
            <p className="text-xl text-cream/90 mb-8 leading-relaxed">
              Whether you're an athlete looking for authentic partnerships or a business 
              seeking meaningful connections, we're here to help you grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to={user ? "/personality-test" : "/login"}
                className="bg-white text-forest-green px-8 py-4 rounded-lg font-semibold hover:bg-cream transition-colors"
              >
                Get Started as an Athlete
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;