import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ResumeUpload from '@/components/dashboard/ResumeUpload';
import JobDescriptionInput from '@/components/dashboard/JobDescriptionInput';
import ResumeAnalysisResults from '@/components/dashboard/ResumeAnalysisResults';
import { useToast } from "@/hooks/use-toast";

interface ResumeAnalysis {
  fileName: string;
  match_score: number;
  missing_keywords: string[];
  key_matches: string[];
  suggestions: string[];
  analyzed: boolean;
}

const HRDashboard: React.FC = () => {
  const [resumeAnalyses, setResumeAnalyses] = useState<ResumeAnalysis[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasJobDescription, setHasJobDescription] = useState(false);
  const { toast } = useToast();

  const handleResumeUpload = async (files: FileList) => {
    setIsAnalyzing(true);
    const analyses: ResumeAnalysis[] = [];
    
    try {
      for (let i = 0; i < files.length; i++) {
        const formData = new FormData();
        formData.append("resume", files[i]);
        
        const res = await fetch("http://localhost:5000/upload-resume", {
          method: "POST",
          body: formData,
        });
        
        if (!res.ok) {
          throw new Error(`Failed to upload ${files[i].name}`);
        }
        
        const data = await res.json();
        localStorage.setItem(`resume_${files[i].name}`, data.resume_text);
        
        analyses.push({
          fileName: files[i].name,
          match_score: 0,
          missing_keywords: [],
          key_matches: [],
          suggestions: [],
          analyzed: false
        });
      }
      
      setResumeAnalyses(analyses);
      toast({
        title: "Resumes Uploaded",
        description: `Successfully uploaded ${files.length} resume(s)`,
      });
    } catch (error) {
      console.error("Error uploading resumes:", error);
      toast({
        title: "Upload Error",
        description: "Failed to upload one or more resumes",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleJobSubmit = async (jobDescription: string) => {
    if (!resumeAnalyses.length) return;
    
    setIsAnalyzing(true);
    setHasJobDescription(true);

    try {
      const results = await Promise.all(
        resumeAnalyses.map(async (analysis) => {
          try {
            const resumeText = localStorage.getItem(`resume_${analysis.fileName}`);
            if (!resumeText) {
              throw new Error('Resume text not found');
            }

            const response = await fetch("http://localhost:5000/analyze", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                resumeText,
                jobDescription
              })
            });

            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            if (!data || typeof data.match_score !== 'number') {
              throw new Error('Invalid response format');
            }

            return {
              ...analysis,
              match_score: data.match_score,
              missing_keywords: data.missing_keywords || [],
              key_matches: data.key_matches || [],
              suggestions: data.suggestions || [],
              analyzed: true
            };
          } catch (error) {
            console.error(`Analysis error for ${analysis.fileName}:`, error);
            toast({
              title: `Failed to analyze ${analysis.fileName}`,
              description: error.message,
              variant: "destructive"
            });
            return analysis;
          }
        })
      );

      const analyzedResults = results.filter(result => result.analyzed);
      
      if (analyzedResults.length === 0) {
        toast({
          title: "Analysis Failed",
          description: "No resumes could be analyzed. Please try again.",
          variant: "destructive"
        });
      } else {
        setResumeAnalyses(analyzedResults.sort((a, b) => b.match_score - a.match_score));
        toast({
          title: "Analysis Complete",
          description: `Successfully analyzed ${analyzedResults.length} resume(s)`,
        });
      }
    } catch (error) {
      console.error("Error in analysis process:", error);
      toast({
        title: "Analysis Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-resume-blue-50 flex flex-col">
      <Navbar />
      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center mb-8">
            <div className="p-2 bg-resume-blue-100 rounded-lg mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-resume-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-resume-blue-800">
              HR Resume Analysis Dashboard
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            <ResumeUpload onUploadComplete={handleResumeUpload} multiple={true} />
            <JobDescriptionInput
              onSubmit={handleJobSubmit}
              disabled={resumeAnalyses.length === 0}
            />
          </div>

          <div className="space-y-6">
            {isAnalyzing ? (
              <div className="text-center text-gray-700 p-8">
                <div className="animate-spin h-8 w-8 border-4 border-resume-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                Analyzing resumes...
              </div>
            ) : resumeAnalyses.length > 0 && hasJobDescription ? (
              resumeAnalyses
                .filter(analysis => analysis.analyzed)
                .sort((a, b) => b.match_score - a.match_score)
                .map((analysis, index) => (
                  <div key={index} className="bg-white rounded-xl resume-shadow p-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-semibold text-resume-blue-800">
                        {analysis.fileName}
                      </h3>
                      <span className={`text-lg font-bold px-3 py-1 rounded-full ${
                        analysis.match_score >= 80 ? 'bg-green-100 text-green-800' :
                        analysis.match_score >= 60 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {analysis.match_score}% Match
                      </span>
                    </div>
                    <ResumeAnalysisResults analysisResult={analysis} />
                  </div>
                ))
            ) : (
              <div className="text-center text-gray-400 p-8">
                {!resumeAnalyses.length ? 
                  "Upload resumes to begin analysis" :
                  "Add a job description to analyze the resumes"}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HRDashboard;