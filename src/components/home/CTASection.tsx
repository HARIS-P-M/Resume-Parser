
import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto bg-resume-blue-600 rounded-xl overflow-hidden">
          <div className="p-12 relative">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-resume-blue-500 rounded-full opacity-30 -mr-20 -mt-20" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-resume-blue-500 rounded-full opacity-20 -ml-16 -mb-16" />
            
            <div className="relative z-10 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Ready to Supercharge Your Job Search?
              </h2>
              <p className="mt-4 text-xl text-resume-blue-100 max-w-3xl mx-auto">
                Join thousands of job seekers who have optimized their resumes and landed their dream jobs.
              </p>
              
              <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" className="bg-white text-resume-blue-600 hover:bg-resume-blue-50 px-8">
                  <Link to="/dashboard" className="flex items-center">
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              
              <p className="mt-6 text-resume-blue-100 text-sm">
                No credit card required. Free analysis for your first resume.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
