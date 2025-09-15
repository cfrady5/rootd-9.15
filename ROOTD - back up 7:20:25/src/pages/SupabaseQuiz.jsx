import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabaseClient';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';
import { Leaf, Send, Loader2 } from 'lucide-react';

const SupabaseQuiz = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    school: '',
    sport: '',
    class_year: '',
    ...Object.fromEntries([...Array(25)].map((_, i) => [`q${i + 1}`, '']))
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const quiz_answers = {};
    for (let i = 1; i <= 25; i++) {
      quiz_answers[`q${i}`] = formData[`q${i}`];
    }

    const payload = {
      name: formData.name,
      email: formData.email,
      school: formData.school,
      sport: formData.sport,
      class_year: formData.class_year,
      ...quiz_answers
    };

    console.log("Submitting to Supabase:", payload);

    const { data, error } = await supabase.from('quiz_results').insert([payload]);

    console.log("Insert Result:", data, error);
    setIsSubmitting(false);

    if (error) {
      toast({
        title: "Database Error",
        description: error.message,
        variant: "destructive"
      });
    } else {
      toast({
        title: "Profile Submitted",
        description: "Thanks for completing the quiz! Your answers were saved."
      });

      setFormData({
        name: '', email: '', school: '', sport: '', class_year: '',
        ...Object.fromEntries([...Array(25)].map((_, i) => [`q${i + 1}`, '']))
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Rootd - Athlete Quiz</title>
        <meta name="description" content="Complete the Rootd athlete onboarding quiz." />
      </Helmet>
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-3xl"
        >
          <Card className="bg-light-green p-6 rounded-2xl shadow-2xl border border-dark-green/10">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-medium-green p-3 rounded-full">
                  <Leaf className="h-8 w-8 text-white" />
                </div>
              </div>
              <CardTitle className="text-3xl font-extrabold text-dark-green">Athlete Profile Quiz</CardTitle>
              <CardDescription className="mt-2 text-dark-green/70">
                Tell us about yourself to personalize your Rootd experience.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input id="name" placeholder="Full Name" required value={formData.name} onChange={handleChange} />
                  <Input id="email" placeholder="School Email" required value={formData.email} onChange={handleChange} />
                  <Input id="school" placeholder="School" required value={formData.school} onChange={handleChange} />
                  <Input id="sport" placeholder="Sport" required value={formData.sport} onChange={handleChange} />
                  <Input id="class_year" placeholder="Class Year" required value={formData.class_year} onChange={handleChange} />
                </div>

                <div className="space-y-4 pt-4 border-t border-dark-green/20">
                  {[...Array(25)].map((_, i) => (
                    <Textarea
                      key={`q${i + 1}`}
                      id={`q${i + 1}`}
                      placeholder={`Question ${i + 1}`}
                      value={formData[`q${i + 1}`]}
                      onChange={handleChange}
                      className="bg-white"
                    />
                  ))}
                </div>

                <div>
                  <Button type="submit" disabled={isSubmitting} className="w-full flex justify-center">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Submit Profile
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
};

export default SupabaseQuiz;
