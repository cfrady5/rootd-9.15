import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { ArrowRight, Users, Target, Trophy, Star, CheckCircle, HeartHandshake as Handshake, BrainCircuit } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  
  const features = [
    {
      icon: <BrainCircuit className="h-8 w-8 text-medium-green" />,
      title: "Personality Matching",
      description: "Our unique test uncovers your core values and communication style to find truly compatible partners."
    },
    {
      icon: <Users className="h-8 w-8 text-medium-green" />,
      title: "Local Connections",
      description: "We focus on building bridges between you and the businesses in your own community."
    },
    {
      icon: <Handshake className="h-8 w-8 text-medium-green" />,
      title: "Authentic Partnerships",
      description: "Discover legitimate NIL opportunities that align with your personal brand and values, not just your sport."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      sport: "Basketball",
      university: "State University",
      quote: "Rootd helped me find the perfect partnership with a local fitness studio. It feels authentic and aligns with my values.",
      rating: 5
    },
    {
      name: "Mike Rodriguez",
      sport: "Football",
      university: "Tech College",
      quote: "The personality test was spot-on. I'm now working with a local restaurant that shares my passion for community service.",
      rating: 5
    },
    {
      name: "Emma Chen",
      sport: "Soccer",
      university: "Metro University",
      quote: "Finally, a platform that understands what athletes really want - genuine connections, not just transactions.",
      rating: 5
    }
  ];

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.8 },
    viewport: { once: true, amount: 0.3 }
  };
  
  return (
    <>
      <Helmet>
        <title>Rootd - Connecting Athletes with Local Businesses</title>
        <meta name="description" content="Rootd connects college athletes with local businesses through personality-based matching for authentic NIL partnerships." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-light-green min-h-[calc(100vh-80px)] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.8 }} 
              className="text-center lg:text-left"
            >
              <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
                Rootd in Community,
                <span className="block text-dark-green">Driven by Athletes</span>
              </h1>
              <p className="text-xl text-black/80 mb-8 leading-relaxed">
                Connect with local businesses that share your values and interests. Build authentic partnerships that go beyond transactions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to={user ? "/personality-test" : "/login"} className="btn-primary inline-flex items-center justify-center space-x-2 text-lg px-8 py-4">
                  <span>Take the Personality Test</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.8, delay: 0.2 }} 
              className="relative"
            >
              <div className="relative z-10">
                <img   className="rounded-2xl shadow-2xl w-full h-96 object-cover animate-float" alt="Diverse college athletes in action" src="https://images.unsplash.com/photo-1558967654-f619720935a1" />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-medium-green rounded-2xl opacity-20"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Page Break */}
      <div className="w-full h-1 bg-gradient-to-r from-transparent via-medium-green to-transparent my-12 md:my-20"></div>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              A Different Approach to NIL
            </h2>
            <p className="text-xl text-black/80 max-w-3xl mx-auto">
              We go beyond stats and followers. Our platform uses personality insights to create truly meaningful connections.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index} 
                className="bg-light-green/50 p-8 rounded-2xl shadow-lg card-hover text-center border border-dark-green/10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, amount: 0.5 }}
              >
                <div className="bg-medium-green/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-black mb-4">
                  {feature.title}
                </h3>
                <p className="text-black/80 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-light-green mt-12 md:mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                For Athletes, By Athletes
              </h2>
              <div className="space-y-4">
                {[
                  "Find partnerships that align with your personality.",
                  "Connect with businesses that care about your community.",
                  "Gain professional experience beyond the field.",
                  "Build your personal brand authentically.",
                  "Secure fair compensation for your influence.",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-medium-green flex-shrink-0 mt-1" />
                    <span className="text-black">{benefit}</span>
                  </div>
                ))}
              </div>
              <Link to={user ? "/athlete-profile" : "/login"} className="btn-primary inline-flex items-center space-x-2 mt-8">
                <span>Start Your Journey</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </motion.div>
            <motion.div {...fadeIn} transition={{...fadeIn.transition, delay: 0.2}}>
              <img   className="rounded-2xl shadow-xl w-full h-96 object-cover" alt="College athlete working with local business" src="https://images.unsplash.com/photo-1609286232206-94a9ece8db50" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-black/80 max-w-3xl mx-auto">
              Hear from athletes who have found meaningful partnerships through Rootd.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index} 
                className="bg-light-green p-8 rounded-2xl shadow-lg card-hover border border-dark-green/10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, amount: 0.5 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-black/80 mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-dark-green/20 pt-4">
                  <div className="font-semibold text-black">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-black/60">
                    {testimonial.sport} • {testimonial.university}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-bg section-padding mt-12 md:mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Find Your Perfect Match?
            </h2>
            <p className="text-xl text-white mb-8 leading-relaxed">
              Take our personality test and discover local business partnerships that align with your true self.
            </p>
            <Link to={user ? "/personality-test" : "/login"} className="btn-primary inline-flex items-center space-x-2 text-lg px-8 py-4 bg-white text-forest-green hover:bg-cream">
              <span>Get Started Today</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;