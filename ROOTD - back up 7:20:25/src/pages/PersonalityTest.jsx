import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Check, Loader2 } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabaseClient';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { quizQuestions } from '@/data/quizQuestions.js';

const PersonalityTest = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState('loading');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const TOTAL_QUESTIONS = 25;

  const loadQuestions = useCallback(() => {
    setTimeout(() => {
      setQuestions(quizQuestions);
      setStep('test');
    }, 1500);
  }, []);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  const handleAnswerSelect = (questionId, answer, isMultiSelect) => {
    if (isMultiSelect) {
      setAnswers(prev => {
        const currentAnswers = prev[questionId] || [];
        const newAnswers = currentAnswers.some(a => a.id === answer.id)
          ? currentAnswers.filter(a => a.id !== answer.id)
          : [...currentAnswers, answer];
        return { ...prev, [questionId]: newAnswers };
      });
    } else {
      setAnswers(prev => ({ ...prev, [questionId]: answer }));
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleTestCompletion();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleTestCompletion = async () => {
    setStep('analyzing');

    const payload = {
      email: user.email,
      quiz_answers: answers
    };

    const { error: insertError } = await supabase.from('quiz_results').insert([payload]);

    if (insertError) {
      console.error('Error inserting quiz results:', insertError);
      toast({
        title: "Database Error",
        description: "Could not save quiz answers.",
        variant: "destructive"
      });
      setStep('test');
      return;
    }

    // Trigger AI processing via Supabase Edge Function
    await supabase.functions.invoke('process-nil-report', {
      body: { email: user.email }
    });

    setTimeout(() => {
      setStep('completed');
    }, 1000);
  };

  const renderLoadingStep = () => (
    <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
      <Loader2 className="h-16 w-16 text-medium-green animate-spin" />
      <h1 className="text-3xl font-bold mt-6">Preparing Your Assessment</h1>
      <p className="text-lg text-dark-green/80 mt-2">Just a moment...</p>
    </motion.div>
  );

  const renderTestStep = () => {
    if (questions.length === 0) return renderLoadingStep();
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return null;

    const isAnswered = currentQ.multiSelect ? (answers[currentQ.id]?.length > 0) : !!answers[currentQ.id];
    const progressValue = ((currentQuestionIndex + 1) / TOTAL_QUESTIONS) * 100;

    return (
      <motion.div key="test" className="w-full max-w-3xl">
        <div className="mb-6">
          <div className="flex justify-between mb-2">
            <span>Question {currentQuestionIndex + 1} of {TOTAL_QUESTIONS}</span>
            <span>{Math.round(progressValue)}% Complete</span>
          </div>
          <Progress value={progressValue} />
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-xl min-h-[400px]">
          <h2 className="text-2xl font-bold mb-6">{currentQ.question}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentQ.options.map((option) => {
              const isSelected = currentQ.multiSelect
                ? answers[currentQ.id]?.some(a => a.id === option.id)
                : answers[currentQ.id]?.id === option.id;

              return (
                <button
                  key={option.id}
                  onClick={() => handleAnswerSelect(currentQ.id, option, currentQ.multiSelect)}
                  className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${isSelected ? 'border-medium-green bg-medium-green/10' : 'border-gray-200'}`}
                >
                  <div className="flex items-center space-x-4">
                    {currentQ.multiSelect ? (
                      <Checkbox checked={isSelected} />
                    ) : (
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isSelected ? 'bg-medium-green' : 'border-gray-300'}`}></div>
                    )}
                    <span>{option.text}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-between mt-8">
            <Button onClick={handlePreviousQuestion} disabled={currentQuestionIndex === 0}>
              Previous
            </Button>
            <Button onClick={handleNextQuestion} disabled={!isAnswered}>
              {currentQuestionIndex === TOTAL_QUESTIONS - 1 ? 'Finish & Analyze' : 'Next'}
            </Button>
          </div>
        </div>
      </motion.div>
    );
  };

  const renderAnalyzingStep = () => (
    <motion.div key="analyzing" className="text-center">
      <Loader2 className="h-16 w-16 text-medium-green animate-spin" />
      <h1 className="text-3xl font-bold mt-6">Saving Your Results</h1>
      <p className="text-lg text-dark-green/80 mt-2">One moment...</p>
    </motion.div>
  );

  const renderCompletedStep = () => {
    useEffect(() => {
      const timer = setTimeout(() => {
        navigate('/athlete-profile');
      }, 5000);
      return () => clearTimeout(timer);
    }, []);

    return (
      <motion.div key="completed" className="text-center max-w-2xl mx-auto">
        <div className="bg-white p-12 rounded-3xl shadow-2xl border">
          <div className="bg-medium-green/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
            <Check className="h-12 w-12 text-medium-green" />
          </div>
          <h1 className="text-4xl font-bold mb-6">Thank You!</h1>
          <p className="text-xl text-dark-green/80 mb-4">
            Your responses have been submitted. Your NIL report will be emailed to you shortly.
          </p>
          <p className="text-base text-dark-green/70">Redirecting to your profile...</p>
        </div>
      </motion.div>
    );
  };

  return (
    <>
      <Helmet>
        <title>Rootd Personality Quiz</title>
        <meta name="description" content="Take our 25-question quiz to unlock your NIL potential." />
      </Helmet>
      <section className="min-h-screen flex items-center justify-center py-12 px-4 bg-light-green">
        <AnimatePresence mode="wait">
          {step === 'loading' && renderLoadingStep()}
          {step === 'test' && renderTestStep()}
          {step === 'analyzing' && renderAnalyzingStep()}
          {step === 'completed' && renderCompletedStep()}
        </AnimatePresence>
      </section>
    </>
  );
};

export default PersonalityTest;
