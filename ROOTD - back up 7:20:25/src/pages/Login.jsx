
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Leaf, Mail, User, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from '@/components/ui/use-toast';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromDirectorPortal = location.state?.from === '/nil-director-portal';

  const handleAthleteSubmit = (e) => {
    e.preventDefault();
    if (!firstName || !lastName || !email) {
      toast({
        title: "Uh oh!",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }
    if (!email.endsWith('.edu')) {
      toast({
        title: "Invalid Email",
        description: "Please use a valid school-registered email (.edu).",
        variant: "destructive",
      });
      return;
    }
    
    const userData = { firstName, lastName, email };
    if (login(userData)) {
      toast({
        title: `Welcome, ${firstName}!`,
        description: "Let's get your profile started.",
      });
      navigate('/personality-test');
    }
  };

  const handleDirectorSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        title: "Uh oh!",
        description: "Please enter email and password.",
        variant: "destructive",
      });
      return;
    }
    
    const userData = { email };
    if (login(userData, password)) {
      toast({
        title: `Welcome, Director!`,
        description: "You are now logged in.",
      });
      navigate('/nil-director-portal');
    } else if (!email.includes('director@')) {
       toast({
        title: "Access Denied",
        description: "This login is for directors only.",
        variant: "destructive",
      });
    }
  };

  const renderAthleteForm = () => (
    <form className="mt-8 space-y-6" onSubmit={handleAthleteSubmit}>
      <div className="rounded-md shadow-sm">
        <div className="relative mb-4">
          <label htmlFor="first-name" className="sr-only">First Name</label>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-5 w-5 text-gray-400" />
          </div>
          <input id="first-name" name="first-name" type="text" required className="appearance-none rounded-md relative block w-full px-3 py-3 pl-10 border border-gray-300 bg-white placeholder-gray-500 text-black focus:outline-none focus:ring-medium-green focus:border-medium-green sm:text-sm" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
        </div>
        <div className="relative mb-4">
          <label htmlFor="last-name" className="sr-only">Last Name</label>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-5 w-5 text-gray-400" />
          </div>
          <input id="last-name" name="last-name" type="text" required className="appearance-none rounded-md relative block w-full px-3 py-3 pl-10 border border-gray-300 bg-white placeholder-gray-500 text-black focus:outline-none focus:ring-medium-green focus:border-medium-green sm:text-sm" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
        </div>
        <div className="relative">
          <label htmlFor="email-address" className="sr-only">Email address</label>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-gray-400" />
          </div>
          <input id="email-address" name="email" type="email" autoComplete="email" required className="appearance-none rounded-md relative block w-full px-3 py-3 pl-10 border border-gray-300 bg-white placeholder-gray-500 text-black focus:outline-none focus:ring-medium-green focus:border-medium-green sm:text-sm" placeholder="School Email Address (.edu)" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
      </div>
      <div>
        <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-medium-green hover:bg-forest-green focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-light-green focus:ring-medium-green transition-colors">
          Sign Up & Start Test
        </button>
      </div>
    </form>
  );

  const renderDirectorForm = () => (
    <form className="mt-8 space-y-6" onSubmit={handleDirectorSubmit}>
      <div className="rounded-md shadow-sm">
        <div className="relative mb-4">
          <label htmlFor="email-address" className="sr-only">Email address</label>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-gray-400" />
          </div>
          <input id="email-address" name="email" type="email" autoComplete="email" required className="appearance-none rounded-md relative block w-full px-3 py-3 pl-10 border border-gray-300 bg-white placeholder-gray-500 text-black focus:outline-none focus:ring-medium-green focus:border-medium-green sm:text-sm" placeholder="Director Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="relative">
          <label htmlFor="password" className="sr-only">Password</label>
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock className="h-5 w-5 text-gray-400" />
          </div>
          <input id="password" name="password" type="password" required className="appearance-none rounded-md relative block w-full px-3 py-3 pl-10 border border-gray-300 bg-white placeholder-gray-500 text-black focus:outline-none focus:ring-medium-green focus:border-medium-green sm:text-sm" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
      </div>
      <div>
        <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-medium-green hover:bg-forest-green focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-light-green focus:ring-medium-green transition-colors">
          Sign In
        </button>
      </div>
    </form>
  );

  const isDirectorLogin = fromDirectorPortal || !isLogin;

  return (
    <>
      <Helmet>
        <title>{isDirectorLogin ? 'Director Login' : 'Create Account'} - Rootd</title>
        <meta name="description" content="Login or create your Rootd account." />
      </Helmet>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full space-y-8 bg-light-green p-10 rounded-2xl shadow-2xl border border-dark-green/10"
        >
          <div>
            <div className="flex justify-center">
              <div className="bg-medium-green p-3 rounded-full">
                <Leaf className="h-8 w-8 text-white" />
              </div>
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-black">
              {isDirectorLogin ? 'Director Portal Login' : 'Create your Athlete account'}
            </h2>
            <p className="mt-2 text-center text-sm text-black/70">
              {isDirectorLogin ? 'Please sign in to access the dashboard' : 'to take the personality test and find your match'}
            </p>
          </div>
          
          {isDirectorLogin ? renderDirectorForm() : renderAthleteForm()}

          {!fromDirectorPortal && (
            <div className="text-center">
              <button onClick={() => setIsLogin(!isLogin)} className="font-medium text-sm text-medium-green hover:text-forest-green">
                {isLogin ? 'Are you a Director? Login here.' : 'Are you an Athlete? Sign up here.'}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </>
  );
};

export default Login;
