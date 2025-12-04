
import React from 'react';
import { FileText, BarChart2, Search, Zap, Award, Lock } from 'lucide-react';

const features = [
  {
    icon: <FileText className="h-8 w-8 text-resume-blue-600" />,
    title: 'Resume Analysis',
    description: 'Our AI thoroughly analyzes your resume, identifying strengths and areas for improvement.'
  },
  {
    icon: <BarChart2 className="h-8 w-8 text-resume-blue-600" />,
    title: 'ATS Optimization',
    description: 'Ensure your resume passes through Applicant Tracking Systems with our optimization tools.'
  },
  {
    icon: <Search className="h-8 w-8 text-resume-blue-600" />,
    title: 'Keyword Matching',
    description: 'Match your resume with job descriptions to highlight the most relevant keywords.'
  },
  {
    icon: <Zap className="h-8 w-8 text-resume-blue-600" />,
    title: 'Content Suggestions',
    description: 'Get AI-powered suggestions to improve your resume content, format, and overall impact.'
  },
  {
    icon: <Award className="h-8 w-8 text-resume-blue-600" />,
    title: 'Skills Highlighting',
    description: 'Automatically identify and emphasize your most relevant skills for each job application.'
  },
  {
    icon: <Lock className="h-8 w-8 text-resume-blue-600" />,
    title: 'Privacy Focused',
    description: 'Your data is encrypted and we never share your information with third parties.'
  }
];
// FeaturesSection.jsx
import { Element } from 'react-scroll';

const FeaturesSection = () => {
  return (
    <Element name="features">
      <section className="py-20 bg-white">
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-resume-blue-800">
            Features That Set You Apart
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Our AI-powered tools help optimize your resume and boost your chances of landing interviews.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl border border-gray-100 resume-shadow hover:border-resume-blue-100 transition-all duration-300 hover:translate-y-[-5px]"
            >
              <div className="p-3 bg-resume-blue-50 rounded-lg inline-block mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-resume-blue-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </section>
    </Element>
  );
};

export default FeaturesSection;
