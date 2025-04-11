
import React from 'react';
import { Upload, FileSearch, FileText, FileCheck } from 'lucide-react';

const steps = [
  {
    icon: <Upload className="h-8 w-8 text-white" />,
    title: 'Upload Your Resume',
    description: 'Start by uploading your existing resume in PDF, DOCX, or plain text format.'
  },
  {
    icon: <FileSearch className="h-8 w-8 text-white" />,
    title: 'AI Analysis',
    description: 'Our AI analyzes your resume's structure, content, and formatting to identify improvement areas.'
  },
  {
    icon: <FileText className="h-8 w-8 text-white" />,
    title: 'Add Job Description',
    description: 'Paste the job description you're targeting to receive tailored optimization suggestions.'
  },
  {
    icon: <FileCheck className="h-8 w-8 text-white" />,
    title: 'Optimize & Download',
    description: 'Apply AI-powered suggestions, optimize your resume, and download the improved version.'
  }
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 bg-resume-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-resume-blue-800">
            How Resume Revolution Works
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Follow these simple steps to optimize your resume and increase your chances of landing interviews.
          </p>
        </div>
        
        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-resume-blue-200 transform -translate-y-1/2 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 gradient-blue rounded-full flex items-center justify-center mx-auto relative">
                  {step.icon}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-resume-blue-800 font-bold border-2 border-resume-blue-200">
                    {index + 1}
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-resume-blue-800">
                  {step.title}
                </h3>
                <p className="mt-2 text-gray-600 max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
