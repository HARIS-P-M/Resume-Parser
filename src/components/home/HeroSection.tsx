
import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden bg-white">
      <div 
        className="absolute inset-0 bg-resume-blue-50 transform -skew-y-6 origin-top-left z-0"
        style={{ top: '20%', height: '100%' }}
      />
      
      <div className="container mx-auto px-4 pt-20 pb-24 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-up">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-resume-blue-800 leading-tight">
            Unlock Your Career Potential With <span className="text-resume-blue-600">AI-Powered</span> Resumes
          </h1>
          
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            Our AI analyzes your resume, provides personalized recommendations, and optimizes it 
            to match job descriptions. Stand out and land more interviews.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-resume-blue-600 hover:bg-resume-blue-700 text-white px-8">
              <Link to="/Dashboard" className="flex items-center">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            
            <Button size="lg" variant="outline" className="border-resume-blue-600 text-resume-blue-600">
              See How It Works
            </Button>
          </div>
          
          <div className="mt-12 text-gray-500 flex justify-center items-center space-x-8">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-resume-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>AI-Powered Analysis</span>
            </div>
            <div className="flex items-center">
              <svg className="h-5 w-5 text-resume-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>ATS Optimization</span>
            </div>
            <div className="flex items-center">
              <svg className="h-5 w-5 text-resume-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Job Match Score</span>
            </div>
          </div>
        </div>
      </div>
      
      </div>

  );
};

export default HeroSection;
