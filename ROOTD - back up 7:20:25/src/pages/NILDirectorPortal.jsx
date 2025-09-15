import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, BarChart, HeartHandshake as Handshake, Briefcase, Download, CheckCircle, XCircle, Search, Filter, ChevronDown, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { toast } from '@/components/ui/use-toast';

const mockAthletes = [
  { name: 'Jane Doe', email: 'jane@school.edu', sport: 'Track', quizCompleted: true, deals: 3, dealValue: 4200, lastActive: '2025-07-12', classYear: 'Senior' },
  { name: 'John Smith', email: 'jsmith@school.edu', sport: 'Football', quizCompleted: true, deals: 0, dealValue: 0, lastActive: '2025-07-02', classYear: 'Junior' },
  { name: 'Emily White', email: 'emily@school.edu', sport: 'Basketball', quizCompleted: false, deals: 1, dealValue: 500, lastActive: '2025-06-28', classYear: 'Sophomore' },
  { name: 'Michael Brown', email: 'mbrown@school.edu', sport: 'Football', quizCompleted: true, deals: 5, dealValue: 12500, lastActive: '2025-07-15', classYear: 'Senior' },
  { name: 'Sarah Green', email: 'sarahg@school.edu', sport: 'Track', quizCompleted: true, deals: 2, dealValue: 1800, lastActive: '2025-07-10', classYear: 'Freshman' },
];

const NILDirectorPortal = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ sport: 'All', classYear: 'All' });

  const stats = useMemo(() => ({
    totalAthletes: mockAthletes.length,
    totalDeals: mockAthletes.reduce((sum, a) => sum + a.deals, 0),
    totalValue: mockAthletes.reduce((sum, a) => sum + a.dealValue, 0),
    businessesReached: 42, // Mock data
  }), []);

  const sports = useMemo(() => ['All', ...new Set(mockAthletes.map(a => a.sport))], []);
  const classYears = useMemo(() => ['All', ...new Set(mockAthletes.map(a => a.classYear))], []);

  const filteredAthletes = useMemo(() => 
    mockAthletes.filter(athlete =>
      (athlete.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      athlete.email.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filters.sport === 'All' || athlete.sport === filters.sport) &&
      (filters.classYear === 'All' || athlete.classYear === filters.classYear)
    ),
  [searchTerm, filters]);

  const handleExport = () => {
    toast({
      title: '🚧 Feature in Development',
      description: 'Export to CSV is coming soon!',
    });
  };
  
  const handleInvite = () => {
    toast({
      title: '🚧 Feature in Development',
      description: 'Inviting new athletes is coming soon!',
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
        <title>NIL Director Portal - Rootd</title>
        <meta name="description" content="Dashboard for NIL Directors to manage athletes and view metrics." />
      </Helmet>
      <section className="bg-white min-h-screen py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn}>
            <h1 className="text-3xl md:text-4xl font-bold text-dark-green mb-2">NIL Director Portal</h1>
            <p className="text-lg text-dark-green/80 mb-8">Welcome! Here's a real-time overview of your athletic department.</p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
            variants={{ animate: { transition: { staggerChildren: 0.1 } } }}
            initial="initial"
            animate="animate"
          >
            <motion.div variants={fadeIn}>
                <Card className="bg-light-green border-dark-green/10 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-dark-green">Total Athletes Enrolled</CardTitle>
                        <Users className="h-5 w-5 text-medium-green" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-dark-green">{stats.totalAthletes}</div>
                        <p className="text-xs text-dark-green/70 mt-1">+2 this month</p>
                    </CardContent>
                </Card>
            </motion.div>
            <motion.div variants={fadeIn}>
                <Card className="bg-light-green border-dark-green/10 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-dark-green">Total Deals Completed</CardTitle>
                        <Handshake className="h-5 w-5 text-medium-green" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-dark-green">{stats.totalDeals}</div>
                        <p className="text-xs text-dark-green/70 mt-1">+5 this month</p>
                    </CardContent>
                </Card>
            </motion.div>
            <motion.div variants={fadeIn}>
                <Card className="bg-light-green border-dark-green/10 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-dark-green">Total Deal Value</CardTitle>
                        <BarChart className="h-5 w-5 text-medium-green" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-dark-green">${stats.totalValue.toLocaleString()}</div>
                        <p className="text-xs text-dark-green/70 mt-1>">+12% from last month</p>
                    </CardContent>
                </Card>
            </motion.div>
            <motion.div variants={fadeIn}>
                <Card className="bg-light-green border-dark-green/10 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-dark-green">Businesses Reached</CardTitle>
                        <Briefcase className="h-5 w-5 text-medium-green" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-dark-green">{stats.businessesReached}</div>
                        <p className="text-xs text-dark-green/70 mt-1">in a 25-mile radius</p>
                    </CardContent>
                </Card>
            </motion.div>
          </motion.div>

          <motion.div {...fadeIn} transition={{ delay: 0.4 }}>
            <Card className="shadow-xl border-dark-green/10">
                <CardHeader>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <CardTitle className="text-xl text-dark-green">Athlete Management</CardTitle>
                            <p className="text-sm text-dark-green/70 mt-1">Search, filter, and view athlete details.</p>
                        </div>
                        <div className="flex items-center gap-2 w-full md:w-auto flex-wrap">
                            <div className="relative w-full sm:w-auto sm:flex-grow md:w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <Input placeholder="Search athletes..." className="pl-10 bg-white" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                            </div>
                            <DropdownMenu.Root>
                                <DropdownMenu.Trigger asChild>
                                    <Button variant="outline" className="flex-shrink-0 bg-white">
                                        <Filter className="h-4 w-4 mr-2" />
                                        Filter
                                        <ChevronDown className="h-4 w-4 ml-2" />
                                    </Button>
                                </DropdownMenu.Trigger>
                                <DropdownMenu.Content className="w-56 bg-white p-2 rounded-md shadow-lg border">
                                    <DropdownMenu.Label className="px-2 py-1.5 text-sm font-semibold">Filter by Sport</DropdownMenu.Label>
                                    <DropdownMenu.Separator className="h-px bg-gray-200 my-1" />
                                    <DropdownMenu.RadioGroup value={filters.sport} onValueChange={(value) => setFilters(f => ({...f, sport: value}))}>
                                        {sports.map(sport => (
                                            <DropdownMenu.RadioItem key={sport} value={sport} className="text-sm px-2 py-1.5 rounded-md hover:bg-light-green cursor-pointer">{sport}</DropdownMenu.RadioItem>
                                        ))}
                                    </DropdownMenu.RadioGroup>
                                    <DropdownMenu.Label className="px-2 py-1.5 text-sm font-semibold mt-2">Filter by Year</DropdownMenu.Label>
                                    <DropdownMenu.Separator className="h-px bg-gray-200 my-1" />
                                    <DropdownMenu.RadioGroup value={filters.classYear} onValueChange={(value) => setFilters(f => ({...f, classYear: value}))}>
                                        {classYears.map(year => (
                                            <DropdownMenu.RadioItem key={year} value={year} className="text-sm px-2 py-1.5 rounded-md hover:bg-light-green cursor-pointer">{year}</DropdownMenu.RadioItem>
                                        ))}
                                    </DropdownMenu.RadioGroup>
                                </DropdownMenu.Content>
                            </DropdownMenu.Root>
                            <Button onClick={handleExport} variant="secondary" className="flex-shrink-0 bg-white">
                                <Download className="h-4 w-4 mr-2" />
                                Export
                            </Button>
                             <Button onClick={handleInvite} className="flex-shrink-0 bg-medium-green text-white hover:bg-forest-green">
                                Invite Athlete
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-light-green/50 hover:bg-light-green/70">
                                    <TableHead className="text-dark-green font-semibold">Athlete</TableHead>
                                    <TableHead className="text-dark-green font-semibold">Sport</TableHead>
                                    <TableHead className="text-dark-green font-semibold text-center">Quiz</TableHead>
                                    <TableHead className="text-dark-green font-semibold text-right">Deals</TableHead>
                                    <TableHead className="text-dark-green font-semibold text-right">Value</TableHead>
                                    <TableHead className="text-dark-green font-semibold text-right">Last Active</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredAthletes.map((athlete) => (
                                    <TableRow key={athlete.email} className="hover:bg-light-green/30">
                                        <TableCell className="font-medium text-dark-green">
                                            <div>{athlete.name}</div>
                                            <div className="text-xs text-dark-green/60">{athlete.email}</div>
                                        </TableCell>
                                        <TableCell className="text-dark-green/80">{athlete.sport}</TableCell>
                                        <TableCell className="text-center">
                                            {athlete.quizCompleted ? <CheckCircle className="h-5 w-5 text-green-500 mx-auto" /> : <XCircle className="h-5 w-5 text-red-500 mx-auto" />}
                                        </TableCell>
                                        <TableCell className="text-right text-dark-green">{athlete.deals}</TableCell>
                                        <TableCell className="text-right text-dark-green">${athlete.dealValue.toLocaleString()}</TableCell>
                                        <TableCell className="text-right text-dark-green/80">{athlete.lastActive}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                    {filteredAthletes.length === 0 && (
                        <div className="text-center py-12 text-dark-green/70">
                            <p>No athletes found matching your criteria.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default NILDirectorPortal;