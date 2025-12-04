import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ResumeUpload from '@/components/dashboard/ResumeUpload';
import JobDescriptionInput from '@/components/dashboard/JobDescriptionInput';
import ResumeAnalysisResults from '@/components/dashboard/ResumeAnalysisResults';
import ChatBot from '@/components/dashboard/chatbot'; // ✅ ChatBot included

const Dashboard = () => {
  const [resumeText, setResumeText] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleResumeUpload = (files: FileList) => {
    if (files.length > 0) {
      // For user dashboard, we only process the first file
      const formData = new FormData();
      formData.append("resume", files[0]);
      
      fetch("http://localhost:5000/upload-resume", {
        method: "POST",
        body: formData,
      })
      .then(res => res.json())
      .then(data => {
        if (data.resume_text) {
          setResumeText(data.resume_text);
        }
      })
      .catch(error => {
        console.error("Error uploading resume:", error);
      });
    }
  };

  const handleJobSubmit = async (jobDescription: string) => {
    const resume = localStorage.getItem("resume_text") || resumeText;
    if (!resume || !jobDescription) return;

    setIsAnalyzing(true);
    try {
      // console.log("resume",resume);
      // console.log("jobdes",jobDescription);
       
      // const res = await fetch("http://localhost:5000/analyze", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json"
      //   },
      //   body: JSON.stringify({ resumeText: resume, jobDescription })
      // });
      
      // const data = await res.json();
      // console.log("data=>",data);
      // console.log("analysisResult=>",analysisResult)
      setAnalysisResult(jobDescription);
    } catch (error) {
      console.error("Error analyzing resume:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-resume-blue-800 mb-8">
            Resume Optimization Dashboard
          </h1>

          {/* Upload + JD Inputs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            <ResumeUpload onUploadComplete={handleResumeUpload} />
            <JobDescriptionInput
              onSubmit={handleJobSubmit}
              disabled={!resumeText}
            />
          </div>

          {/* Results Panel */}
          <div className="w-full">
            <div className="bg-white rounded-xl resume-shadow p-6 min-h-[500px]">
              {isAnalyzing ? (
                <div className="text-center text-gray-700 my-auto">Analyzing your resume...</div>
              ) : analysisResult ? (
                <ResumeAnalysisResults analysisResult={analysisResult} />
              ) : (
                <div className="text-center text-gray-400 my-auto">
                  Submit a resume and job description to view analysis results.
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
