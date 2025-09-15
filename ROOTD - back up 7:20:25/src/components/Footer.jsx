import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
const Footer = () => {
  const handleNewsletterSubmit = e => {
    e.preventDefault();
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };
  const handleSocialClick = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };
  return <footer className="bg-dark-green text-cream">
      <div className="bg-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Quick Links */}
            <div className="space-y-4">
              <span className="text-lg font-semibold text-white">Quick Links</span>
              <div className="flex flex-col space-y-2">
                <Link to="/" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Home
                </Link>
                <Link to="/athlete-profile" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Athlete Profile
                </Link>
                <Link to="/personality-test" className="text-cream/80 hover:text-white transition-colors text-sm">
                  Personality Test
                </Link>
                <Link to="/about" className="text-cream/80 hover:text-white transition-colors text-sm">
                  About Us
                </Link>
              </div>
            </div>

            {/* About Section */}
            <div className="space-y-4 md:col-span-2">
              <span className="text-lg font-semibold text-white">About Rootd</span>
              <p className="text-cream/80 text-sm leading-relaxed">
                Rootd is a premier NIL platform dedicated to connecting college athletes with authentic local partnerships. Our unique personality-based matching system ensures that every partnership is meaningful and beneficial for both athletes and businesses. We believe in fostering community, driving value, and creating opportunities that go beyond the game.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <span className="text-lg font-semibold text-white">Contact Info</span>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-medium-green" />
                  <span className="text-cream/80 text-sm">support@rootd.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-medium-green" />
                  <span className="text-cream/80 text-sm">(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-medium-green" />
                  <span className="text-cream/80 text-sm">123 College Ave, University City</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-medium-green p-2 rounded-lg">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Rootd</span>
            </div>
            <p className="text-cream/80 text-sm leading-relaxed">
              Rooted in Community, Driven by Athletes.
            </p>
            <div className="flex space-x-4">
              <button onClick={handleSocialClick} className="text-cream/60 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </button>
              <button onClick={handleSocialClick} className="text-cream/60 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </button>
              <button onClick={handleSocialClick} className="text-cream/60 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </button>
              <button onClick={handleSocialClick} className="text-cream/60 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Empty cells for spacing */}
          <div className="hidden lg:block"></div>
          <div className="hidden lg:block"></div>

          {/* Newsletter */}
          <div className="space-y-4">
            <span className="text-lg font-semibold text-white">Stay Updated</span>
            <p className="text-cream/80 text-sm">
              Get the latest news about NIL opportunities and platform updates.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <input type="email" placeholder="Enter your email" className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white placeholder-cream/60 focus:outline-none focus:ring-2 focus:ring-medium-green" />
              <button type="submit" className="w-full bg-medium-green text-white py-2 px-4 rounded-md hover:bg-forest-green transition-colors text-sm font-medium">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-cream/60 text-sm">© 2025 Rootd. All rights reserved.</p>
            <div className="flex space-x-6">
              <button onClick={handleSocialClick} className="text-cream/60 hover:text-white transition-colors text-sm">
                Privacy Policy
              </button>
              <button onClick={handleSocialClick} className="text-cream/60 hover:text-white transition-colors text-sm">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;