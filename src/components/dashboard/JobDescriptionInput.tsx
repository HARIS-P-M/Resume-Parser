import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Briefcase } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface JobDescriptionInputProps {
  onSubmit?: (analysisResult: any) => void;
  disabled?: boolean;
}

const JobDescriptionInput = ({ onSubmit, disabled = false }: JobDescriptionInputProps) => {
  const [jobDescription, setJobDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (jobDescription.trim().length < 50) {
      toast({
        title: "Job description too short",
        description: "Please provide a more detailed job description.",
        variant: "destructive",
      });
      return;
    }

    const resumeText = localStorage.getItem("resume_text");
    if (!resumeText) {
      toast({
        title: "Resume not found",
        description: "Please upload your resume first.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('http://localhost:5000/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeText: resumeText,
          jobDescription: jobDescription,
        }),
      });

      const data = await res.json();

      if (data.match_score) {
        toast({
          title: "Analysis Complete",
          description: `Match Score: ${data.match_score}%`,
        });
        onSubmit?.(data);
      } else {
        toast({
          title: "Analysis Error",
          description: "The analysis did not return valid results.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Server Error",
        description: "Failed to analyze. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`p-6 bg-white rounded-xl resume-shadow transition-opacity ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
      <div className="flex items-center mb-4">
        <div className="p-2 bg-resume-blue-50 rounded-lg mr-3">
          <Briefcase className="h-5 w-5 text-resume-blue-600" />
        </div>
        <h2 className="text-2xl font-semibold text-resume-blue-800">Job Description</h2>
      </div>

      <p className="text-gray-600 mb-4">
        {disabled
          ? "Please upload your resume first to continue."
          : "Paste the job description you're applying for below."}
      </p>

      <form onSubmit={handleSubmit}>
        <Textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste job description here..."
          className="min-h-[150px] mb-4"
          disabled={disabled}
        />

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">
            {jobDescription.length} characters
            {jobDescription.length > 0 && jobDescription.length < 50 && (
              <span className="text-amber-600"> (min 50)</span>
            )}
          </p>

          <Button
            type="submit"
            className="bg-resume-blue-600 hover:bg-resume-blue-700"
            disabled={disabled || jobDescription.length < 50 || isLoading}
          >
            {isLoading ? "Analyzing..." : "Analyze Match"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default JobDescriptionInput;
