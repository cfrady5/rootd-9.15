import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { HeartHandshake as Handshake, PlusCircle, Instagram, Twitter, BarChart2, QrCode, Download, Share2, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import QRCode from 'qrcode.react';

const mockDeals = [
  { name: 'Local Coffee Shop', type: 'Social Media Post', status: 'Completed', value: 250, startDate: '2025-06-01', endDate: '2025-06-05' },
  { name: 'University Bookstore', type: 'Appearance', status: 'Active', value: 500, startDate: '2025-07-10', endDate: '2025-08-10' },
  { name: 'National Sportswear Brand', type: 'Product Endorsement', status: 'Pending', value: 5000, startDate: '2025-09-01', endDate: '2026-09-01' },
];

const StatusIcon = ({ status }) => {
  switch (status) {
    case 'Completed': return <CheckCircle className="h-5 w-5 text-green-500" />;
    case 'Active': return <Clock className="h-5 w-5 text-blue-500" />;
    case 'Pending': return <AlertCircle className="h-5 w-5 text-yellow-500" />;
    default: return null;
  }
};

const AthleteDashboard = () => {
  const { user } = useAuth();
  const publicProfileUrl = `${window.location.origin}/profile/${user?.firstName?.toLowerCase()}-${user?.lastName?.toLowerCase()}`;

  const handleFeatureClick = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const downloadQRCode = () => {
    const canvas = document.getElementById('qr-code-canvas');
    const pngUrl = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
    let downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = "rootd-profile-qr-code.png";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
     toast({
      title: "QR Code Downloaded!",
      description: "Share it to connect with brands.",
    });
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <>
      <Helmet>
        <title>Athlete Dashboard - Rootd</title>
        <meta name="description" content="Your personal dashboard to manage NIL deals, social media, and more." />
      </Helmet>
      <div className="bg-white min-h-screen py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn}>
            <h1 className="text-3xl md:text-4xl font-bold text-dark-green mb-2">Welcome, {user?.firstName}!</h1>
            <p className="text-lg text-dark-green/80 mb-8">This is your command center for all things NIL.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <motion.div variants={fadeIn}>
                <Card className="shadow-xl border-dark-green/10">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div >
                      <CardTitle className="text-xl text-dark-green flex items-center"><Handshake className="mr-2 h-6 w-6 text-medium-green"/>Deal Tracker</CardTitle>
                      <p className="text-sm text-dark-green/70 mt-1">Manage your current and past NIL deals.</p>
                    </div>
                    <Button onClick={handleFeatureClick} className="bg-medium-green text-white hover:bg-forest-green">
                      <PlusCircle className="mr-2 h-4 w-4" /> Add New Deal
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Business</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="text-right">Value</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockDeals.map((deal, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{deal.name}</TableCell>
                            <TableCell>{deal.type}</TableCell>
                            <TableCell><StatusIcon status={deal.status} /></TableCell>
                            <TableCell className="text-right">${deal.value.toLocaleString()}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={fadeIn}>
                <Card className="shadow-xl border-dark-green/10">
                  <CardHeader>
                    <CardTitle className="text-xl text-dark-green flex items-center"><BarChart2 className="mr-2 h-6 w-6 text-medium-green"/>Social Media</CardTitle>
                     <p className="text-sm text-dark-green/70 mt-1">Connect your accounts to showcase your reach.</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center bg-light-green p-4 rounded-lg mb-4">
                        <span className="font-bold text-dark-green">Total Social Reach</span>
                        <span className="text-2xl font-bold text-medium-green">18,400</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Button onClick={handleFeatureClick} variant="outline" className="w-full justify-start text-left bg-white"><Instagram className="mr-2 h-5 w-5 text-pink-500"/>Connect Instagram</Button>
                        <Button onClick={handleFeatureClick} variant="outline" className="w-full justify-start text-left bg-white"><Twitter className="mr-2 h-5 w-5 text-sky-500"/>Connect Twitter</Button>
                        <Button onClick={handleFeatureClick} variant="outline" className="w-full justify-start text-left bg-white"><svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 16 16"><path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3V0Z"/></svg>Connect TikTok</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            <div className="space-y-8">
              <motion.div variants={fadeIn}>
                <Card className="shadow-xl border-dark-green/10">
                  <CardHeader>
                    <CardTitle className="text-xl text-dark-green flex items-center"><Share2 className="mr-2 h-6 w-6 text-medium-green"/>Share Your Profile</CardTitle>
                    <p className="text-sm text-dark-green/70 mt-1">Let brands find you with your public profile.</p>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="p-4 bg-light-green rounded-lg inline-block">
                      <QRCode id="qr-code-canvas" value={publicProfileUrl} size={160} level="H" />
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button onClick={downloadQRCode} variant="outline" className="w-full bg-white"><Download className="mr-2 h-4 w-4"/>QR Code</Button>
                      <Button onClick={handleFeatureClick} variant="outline" className="w-full bg-white"><QrCode className="mr-2 h-4 w-4"/>Media Kit</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              
              <motion.div variants={fadeIn}>
                <Card className="shadow-xl border-dark-green/10 bg-gradient-to-br from-dark-green to-forest-green text-white">
                  <CardHeader>
                    <CardTitle className="text-xl flex items-center">Brand Score</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="relative w-32 h-32 mx-auto">
                        <svg className="w-full h-full" viewBox="0 0 36 36">
                            <path className="text-medium-green/30" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                            <path className="text-medium-green" strokeDasharray="75, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"></path>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold">75</div>
                    </div>
                    <p className="mt-4 text-sm text-cream/80">Your profile is looking great! Complete your bio to reach 100.</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AthleteDashboard;