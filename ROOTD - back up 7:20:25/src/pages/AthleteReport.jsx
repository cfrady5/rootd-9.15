
import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabaseClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Loader2, Download, User, Trophy, Calendar, School as University, Sparkles, Briefcase, Star, MapPin } from 'lucide-react';
import QRCode from 'qrcode.react';
import html2pdf from 'html2pdf.js';

const AthleteReport = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [athlete, setAthlete] = useState(location.state?.athlete || null);
  const [isLoading, setIsLoading] = useState(!athlete);
  const reportRef = useRef();

  useEffect(() => {
    const fetchAthleteData = async () => {
      if (!user) {
        navigate('/login');
        return;
      }
      if (athlete) return; // Already have data from location state

      setIsLoading(true);
      const { data, error } = await supabase
        .from('Athletes')
        .select('*')
        .eq('email', user.email)
        .single();
      
      if (error || !data) {
        toast({ title: "Error", description: "Could not fetch your report data.", variant: "destructive" });
        navigate('/dashboard');
      } else {
        setAthlete(data);
      }
      setIsLoading(false);
    };

    fetchAthleteData();
  }, [user, navigate, athlete]);

  const handleDownloadPdf = () => {
    const element = reportRef.current;
    if (!element) return;
    
    const opt = {
      margin:       0.5,
      filename:     `${athlete.name}_NIL_Report.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    
    toast({ title: "Generating PDF...", description: "Your report will download shortly." });
    html2pdf().from(element).set(opt).save();
  };
  
  const publicProfileUrl = athlete ? `${window.location.origin}/profile/${athlete.name?.toLowerCase().replace(' ','-')}` : '';

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 text-medium-green animate-spin" />
        <p className="text-xl ml-4">Loading Your Report...</p>
      </div>
    );
  }
  
  if (!athlete) {
      return (
          <div className="min-h-screen flex flex-col items-center justify-center text-center">
              <h1 className="text-2xl font-bold">No Report Data Found</h1>
              <p className="mt-2">It seems we couldn't find any report data for your profile.</p>
              <Button onClick={() => navigate('/dashboard')} className="mt-4">Go to Dashboard</Button>
          </div>
      )
  }

  return (
    <>
      <Helmet>
        <title>My NIL Report - {athlete.name}</title>
        <meta name="description" content={`Personalized NIL brand report for ${athlete.name}.`} />
      </Helmet>
      <div className="bg-white min-h-screen py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-dark-green">Your NIL Report</h1>
                    <p className="text-lg text-dark-green/80">Your personalized brand summary and business matches.</p>
                </div>
                <Button onClick={handleDownloadPdf}>
                    <Download className="mr-2 h-4 w-4" /> Download PDF
                </Button>
            </div>
            
            <motion.div 
                ref={reportRef}
                className="bg-light-green p-8 rounded-2xl shadow-lg border border-dark-green/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                {/* Report Header */}
                <div className="flex flex-col sm:flex-row items-center justify-between pb-6 border-b-2 border-medium-green">
                    <div className="text-center sm:text-left">
                        <h2 className="text-4xl font-extrabold text-dark-green">{athlete.name}</h2>
                        <div className="flex flex-wrap justify-center sm:justify-start items-center gap-x-4 gap-y-1 mt-2 text-dark-green/80">
                            <span className="flex items-center"><Trophy className="h-4 w-4 mr-1.5"/>{athlete.sport}</span>
                            <span className="flex items-center"><University className="h-4 w-4 mr-1.5"/>{athlete.school}</span>
                            <span className="flex items-center"><Calendar className="h-4 w-4 mr-1.5"/>{athlete.class_year}</span>
                        </div>
                    </div>
                    <div className="mt-4 sm:mt-0 p-2 bg-white rounded-lg inline-block shadow-md">
                      <QRCode id="qr-code-canvas-report" value={publicProfileUrl} size={80} level="H" />
                    </div>
                </div>

                {/* Brand Summary */}
                <div className="my-8">
                    <Card className="bg-white shadow-md">
                        <CardHeader>
                            <CardTitle className="flex items-center text-xl text-dark-green"><Sparkles className="h-5 w-5 mr-2 text-medium-green"/>AI Brand Summary</CardTitle>
                        </CardHeader>
                        <CardContent>
                           <p className="text-dark-green/90 leading-relaxed italic">
                                {athlete.brand_summary ? `"${athlete.brand_summary}"` : "Your brand summary is being generated. Check back soon!"}
                           </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Suggested Businesses */}
                <div>
                    <Card className="bg-white shadow-md">
                        <CardHeader>
                            <CardTitle className="flex items-center text-xl text-dark-green"><Briefcase className="h-5 w-5 mr-2 text-medium-green"/>Suggested Business Matches</CardTitle>
                             <p className="text-sm text-dark-green/70">Based on your personality and location.</p>
                        </CardHeader>
                        <CardContent>
                            {athlete.suggested_businesses && athlete.suggested_businesses.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {athlete.suggested_businesses.slice(0, 10).map((biz, index) => (
                                        <div key={index} className="p-4 bg-light-green/70 rounded-lg border border-dark-green/10">
                                            <h4 className="font-bold text-dark-green">{biz.name}</h4>
                                            <p className="text-sm text-dark-green/70 flex items-center"><MapPin className="h-3 w-3 mr-1.5" />{biz.vicinity}</p>
                                            {biz.rating && (
                                                <div className="flex items-center mt-1">
                                                    <span className="text-sm font-bold text-yellow-500 mr-1">{biz.rating}</span>
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} className={`h-4 w-4 ${i < Math.round(biz.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                                                    ))}
                                                    <span className="text-xs text-gray-500 ml-2">({biz.user_ratings_total} reviews)</span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <Loader2 className="mx-auto h-8 w-8 animate-spin text-medium-green mb-4" />
                                    <p className="text-dark-green/80">Finding the best local matches for you... Check back soon!</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </motion.div>
        </div>
      </div>
    </>
  );
};

export default AthleteReport;
