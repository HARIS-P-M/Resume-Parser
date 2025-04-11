
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Briefcase } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const JobDescriptionInput = () => {
  const [jobDescription, setJobDescription] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (jobDescription.trim().length < 50) {
      toast({
        title: "Job description too short",
        description: "Please provide a more detailed job description for better analysis.",
        variant: "destructive",
      });
      return;
    }
    
    toast({
      title: "Job description submitted",
      description: "We're analyzing this job description to optimize your resume.",
    });
    
    // Here you would typically send the data to your backend
    console.log("Job description submitted:", jobDescription);
  };

  return (
    <div className="p-6 bg-white rounded-xl resume-shadow">
      <div className="flex items-center mb-4">
        <div className="p-2 bg-resume-blue-50 rounded-lg mr-3">
          <Briefcase className="h-5 w-5 text-resume-blue-600" />
        </div>
        <h2 className="text-2xl font-semibold text-resume-blue-800">Job Description</h2>
      </div>
      
      <p className="text-gray-600 mb-4">
        Paste the job description you're applying for to receive tailored optimization suggestions.
      </p>
      
      <form onSubmit={handleSubmit}>
        <Textarea 
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste job description here..."
          className="min-h-[200px] mb-4 border-gray-300 focus:border-resume-blue-300 focus:ring-resume-blue-200"
        />
        
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">
            {jobDescription.length} characters
            {jobDescription.length < 50 && jobDescription.length > 0 && (
              <span className="text-amber-600"> (minimum 50)</span>
            )}
          </p>
          
          <Button 
            type="submit" 
            disabled={jobDescription.length < 50}
            className="bg-resume-blue-600 hover:bg-resume-blue-700 disabled:bg-gray-300"
          >
            Analyze Match
          </Button>
        </div>
      </form>
    </div>
  );
};

export default JobDescriptionInput;
