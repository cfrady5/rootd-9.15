import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { User, Trophy, Calendar, Instagram, Twitter, Link as LinkIcon, Star, School as University, MapPin } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const mockProfile = {
    name: 'Jane Doe',
    sport: 'Track & Field',
    university: 'Purdue University',
    year: 'Senior',
    position: 'Sprinter',
    hometown: 'Indianapolis, IN',
    major: 'Marketing',
    bio: 'Passionate sprinter with a love for community engagement and fashion. I thrive on competition and am always looking for ways to inspire the next generation of athletes. Seeking partnerships that align with a healthy, active lifestyle and a positive mindset.',
    interests: ['Fashion', 'Community Volunteering', 'Photography', 'Healthy Cooking', 'Travel'],
    socialMedia: {
      instagram: '@jane.doe.track',
      twitter: '@janedoe_runs',
      tiktok: '@janedoesprints'
    },
    dreamCollaboration: 'A national campaign with a major athletic wear brand focused on empowering female athletes.'
};

const PublicAthleteProfile = () => {
    const { athleteName } = useParams();

    const handleSocialClick = () => {
        toast({
            title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
    };

    return (
        <>
            <Helmet>
                <title>{mockProfile.name} - NIL Profile</title>
                <meta name="description" content={`Public NIL profile for ${mockProfile.name}, a ${mockProfile.sport} athlete at ${mockProfile.university}.`} />
            </Helmet>

            <section className="min-h-screen py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="bg-light-green rounded-3xl shadow-2xl overflow-hidden border border-dark-green/10"
                    >
                        <div className="gradient-bg p-8 text-center relative">
                            <div className="relative inline-block mb-4">
                                <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto ring-4 ring-white/30">
                                    <User className="h-16 w-16 text-white" />
                                </div>
                            </div>

                            <h1 className="text-3xl font-bold text-white mb-2 text-shadow">{mockProfile.name}</h1>

                            <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-cream">
                                <div className="flex items-center space-x-2">
                                    <Trophy className="h-5 w-5" />
                                    <span>{mockProfile.sport}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <University className="h-5 w-5" />
                                    <span>{mockProfile.university}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Calendar className="h-5 w-5" />
                                    <span>{mockProfile.year}</span>
                                </div>
                            </div>
                            <div className="mt-6 flex justify-center space-x-4">
                                <button onClick={handleSocialClick} className="text-white/80 hover:text-white transition-colors"><Instagram className="h-6 w-6" /></button>
                                <button onClick={handleSocialClick} className="text-white/80 hover:text-white transition-colors"><Twitter className="h-6 w-6" /></button>
                                <button onClick={handleSocialClick} className="text-white/80 hover:text-white transition-colors"><svg className="h-6 w-6" fill="currentColor" viewBox="0 0 16 16"><path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3V0Z"/></svg></button>
                            </div>
                        </div>

                        <div className="p-8 text-dark-green">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="md:col-span-1 space-y-6">
                                    <div>
                                        <h3 className="text-lg font-semibold text-dark-green mb-2 border-b-2 border-medium-green pb-1">Details</h3>
                                        <div className="space-y-2 text-sm">
                                            <p><span className="font-semibold">Position:</span> {mockProfile.position}</p>
                                            <p><span className="font-semibold">Major:</span> {mockProfile.major}</p>
                                            <p className="flex items-center"><MapPin className="h-4 w-4 mr-2 text-medium-green" /> {mockProfile.hometown}</p>
                                        </div>
                                    </div>
                                     <div>
                                        <h3 className="text-lg font-semibold text-dark-green mb-3 border-b-2 border-medium-green pb-1">Interests</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {mockProfile.interests.map((interest, index) => (
                                                <span key={index} className="bg-medium-green/20 text-medium-green px-3 py-1 rounded-full text-xs font-medium">{interest}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="md:col-span-2">
                                    <h3 className="text-lg font-semibold text-dark-green mb-2">About Me</h3>
                                    <p className="text-dark-green/80 leading-relaxed mb-6">{mockProfile.bio}</p>
                                    
                                    <div className="bg-light-green p-4 rounded-lg border border-dark-green/10">
                                        <h3 className="text-lg font-semibold text-dark-green mb-2 flex items-center"><Star className="h-5 w-5 mr-2 text-yellow-400"/>Dream Partnership</h3>
                                        <p className="text-dark-green/80 leading-relaxed italic">"{mockProfile.dreamCollaboration}"</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                         <div className="bg-dark-green text-center p-4">
                            <p className="text-sm text-cream">Interested in partnering? <button onClick={handleSocialClick} className="font-bold text-white hover:underline">Contact via Rootd</button></p>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default PublicAthleteProfile;