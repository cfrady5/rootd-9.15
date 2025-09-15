import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { User, Trophy, Calendar, Camera, Save, Edit3, Link as LinkIcon, Star, School as University } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { useAuth } from '@/context/AuthContext';

const AthleteProfile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: '',
    sport: 'Your Sport',
    university: '',
    year: 'Your Year',
    position: 'Your Position',
    hometown: 'Your Hometown',
    gpa: '0.0',
    major: 'Your Major',
    bio: 'Tell us about yourself, your passions, and what you\'re looking for in a partnership.',
    schoolProfileUrl: '',
    dreamCollaboration: '',
    interests: [],
    socialMedia: {
      instagram: '@your_instagram',
      twitter: '@your_twitter',
      tiktok: '@your_tiktok'
    }
  });

  useEffect(() => {
    if (user) {
      const storedProfile = localStorage.getItem(`userProfile_${user.email}`);
      if (storedProfile) {
        const parsedProfile = JSON.parse(storedProfile);
        setProfile(p => ({...p, ...parsedProfile}));
        if (!parsedProfile.university) {
          setIsEditing(true);
          toast({
            title: "Please add your university",
            description: "This helps us find local partners for you.",
          });
        }
      } else {
        setProfile(prev => ({ ...prev, name: `${user.firstName} ${user.lastName}` }));
        setIsEditing(true); 
      }
    }
  }, [user]);

  const handleInputChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    if (!profile.university) {
      toast({
        title: "University is required",
        description: "Please enter your university before saving.",
        variant: "destructive",
      });
      return;
    }
    if (user) {
      localStorage.setItem(`userProfile_${user.email}`, JSON.stringify(profile));
    }
    setIsEditing(false);
    toast({
      title: "Profile updated successfully!",
      description: "Your athlete profile has been saved.",
    });
  };

  const handleImageUpload = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>Athlete Profile - Rootd</title>
        <meta name="description" content="Create and manage your athlete profile to connect with local business partnerships." />
      </Helmet>

      <section className="min-h-screen py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-dark-green mb-4">
              Athlete Profile
            </h1>
            <p className="text-xl text-dark-green/80 max-w-2xl mx-auto">
              Showcase your achievements, interests, and personality to attract the right business partnerships.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-cream/10"
          >
            <div className="gradient-bg p-8 text-center relative">
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                  className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg transition-colors"
                >
                  {isEditing ? <Save className="h-5 w-5" /> : <Edit3 className="h-5 w-5" />}
                </button>
              </div>

              <div className="relative inline-block mb-4">
                <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                  <User className="h-16 w-16 text-white" />
                </div>
                <button
                  onClick={handleImageUpload}
                  className="absolute bottom-0 right-0 bg-medium-green hover:bg-forest-green text-white p-2 rounded-full transition-colors"
                >
                  <Camera className="h-4 w-4" />
                </button>
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">{profile.name}</h2>

              <div className="flex flex-wrap justify-center gap-4 text-cream">
                <div className="flex items-center space-x-1">
                  <Trophy className="h-4 w-4" />
                  {isEditing ? (
                    <input
                      type="text"
                      value={profile.sport}
                      onChange={(e) => handleInputChange('sport', e.target.value)}
                      className="bg-white text-black px-2 py-1 rounded-md text-center"
                    />
                  ) : (
                    <span>{profile.sport}</span>
                  )}
                </div>
                <div className="flex items-center space-x-1">
                  <University className="h-4 w-4" />
                  {isEditing ? (
                    <input
                      type="text"
                      value={profile.university}
                      onChange={(e) => handleInputChange('university', e.target.value)}
                      placeholder="Your University*"
                      className={`bg-white text-black px-2 py-1 rounded-md text-center ${!profile.university ? 'border-2 border-red-500' : ''}`}
                    />
                  ) : (
                    <span>{profile.university}</span>
                  )}
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  {isEditing ? (
                    <input
                      type="text"
                      value={profile.year}
                      onChange={(e) => handleInputChange('year', e.target.value)}
                      className="bg-white text-black px-2 py-1 rounded-md text-center"
                    />
                  ) : (
                    <span>{profile.year}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="p-8 text-dark-green">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                <div>
                    <h3 className="text-lg font-semibold text-dark-green mb-4">Basic Information</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-dark-green/70">Position:</span>
                        {isEditing ? <input type="text" value={profile.position} onChange={(e) => handleInputChange('position', e.target.value)} className="bg-gray-100 text-black px-2 py-1 rounded-md text-right w-40" /> : <span className="font-medium text-dark-green">{profile.position}</span>}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dark-green/70">Hometown:</span>
                        {isEditing ? <input type="text" value={profile.hometown} onChange={(e) => handleInputChange('hometown', e.target.value)} className="bg-gray-100 text-black px-2 py-1 rounded-md text-right w-40" /> : <span className="font-medium text-dark-green">{profile.hometown}</span>}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dark-green/70">GPA:</span>
                        {isEditing ? <input type="text" value={profile.gpa} onChange={(e) => handleInputChange('gpa', e.target.value)} className="bg-gray-100 text-black px-2 py-1 rounded-md text-right w-40" /> : <span className="font-medium text-dark-green">{profile.gpa}</span>}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-dark-green/70">Major:</span>
                        {isEditing ? <input type="text" value={profile.major} onChange={(e) => handleInputChange('major', e.target.value)} className="bg-gray-100 text-black px-2 py-1 rounded-md text-right w-40" /> : <span className="font-medium text-dark-green">{profile.major}</span>}
                      </div>
                    </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-dark-green mb-4">Links & Socials</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-dark-green/70 flex items-center"><LinkIcon className="h-4 w-4 mr-2"/>School Profile:</span>
                        {isEditing ? <input type="text" value={profile.schoolProfileUrl} onChange={(e) => handleInputChange('schoolProfileUrl', e.target.value)} placeholder="https://..." className="bg-gray-100 text-black px-2 py-1 rounded-md text-right w-40" /> : <a href={profile.schoolProfileUrl || '#'} target="_blank" rel="noopener noreferrer" className="font-medium text-medium-green hover:underline truncate w-40 text-right">{profile.schoolProfileUrl || 'Not set'}</a>}
                      </div>
                     <div className="flex justify-between items-center">
                        <span className="text-dark-green/70">Instagram:</span>
                        {isEditing ? <input type="text" value={profile.socialMedia.instagram} onChange={(e) => handleInputChange('socialMedia', {...profile.socialMedia, instagram: e.target.value})} className="bg-gray-100 text-black px-2 py-1 rounded-md text-right w-40" /> : <span className="font-medium text-dark-green">{profile.socialMedia.instagram}</span>}
                      </div>
                       <div className="flex justify-between items-center">
                        <span className="text-dark-green/70">Twitter:</span>
                        {isEditing ? <input type="text" value={profile.socialMedia.twitter} onChange={(e) => handleInputChange('socialMedia', {...profile.socialMedia, twitter: e.target.value})} className="bg-gray-100 text-black px-2 py-1 rounded-md text-right w-40" /> : <span className="font-medium text-dark-green">{profile.socialMedia.twitter}</span>}
                      </div>
                       <div className="flex justify-between items-center">
                        <span className="text-dark-green/70">TikTok:</span>
                        {isEditing ? <input type="text" value={profile.socialMedia.tiktok} onChange={(e) => handleInputChange('socialMedia', {...profile.socialMedia, tiktok: e.target.value})} className="bg-gray-100 text-black px-2 py-1 rounded-md text-right w-40" /> : <span className="font-medium text-dark-green">{profile.socialMedia.tiktok}</span>}
                      </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <h3 className="text-lg font-semibold text-dark-green mb-4">Interests</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.interests.length > 0 ? profile.interests.map((interest, index) => (
                      <span key={index} className="bg-medium-green/20 text-medium-green px-3 py-1 rounded-full text-sm font-medium">{interest}</span>
                    )) : <p className="text-dark-green/70">Your interests will appear here after you take the personality test.</p>}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <h3 className="text-lg font-semibold text-dark-green mb-4">Bio</h3>
                  {isEditing ? <textarea value={profile.bio} onChange={(e) => handleInputChange('bio', e.target.value)} rows={4} className="w-full p-4 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medium-green focus:border-transparent text-black" /> : <p className="text-dark-green/80 leading-relaxed">{profile.bio}</p>}
                </div>
                
                <div className="md:col-span-2">
                    <h3 className="text-lg font-semibold text-dark-green mb-4 flex items-center"><Star className="h-5 w-5 mr-2 text-yellow-400"/>Dream Collaboration</h3>
                    {isEditing ? <input type="text" value={profile.dreamCollaboration} onChange={(e) => handleInputChange('dreamCollaboration', e.target.value)} placeholder="e.g., Nike, a local charity, a video game..." className="w-full p-4 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-medium-green focus:border-transparent text-black" /> : <p className="text-dark-green/80 leading-relaxed">{profile.dreamCollaboration || 'Not specified'}</p>}
                </div>

              </div>

              {isEditing && (
                <div className="mt-8 text-center">
                  <button onClick={handleSave} className="btn-primary inline-flex items-center space-x-2">
                    <Save className="h-5 w-5" />
                    <span>Save Profile</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default AthleteProfile;