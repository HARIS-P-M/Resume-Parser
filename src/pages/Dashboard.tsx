
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ResumeUpload from '@/components/dashboard/ResumeUpload';
import JobDescriptionInput from '@/components/dashboard/JobDescriptionInput';
import ResumeAnalysisResults from '@/components/dashboard/ResumeAnalysisResults';

const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-resume-blue-800 mb-8">Resume Optimization Dashboard</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <ResumeUpload />
            <JobDescriptionInput />
          </div>
          
          <div className="mb-8">
            <ResumeAnalysisResults />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
