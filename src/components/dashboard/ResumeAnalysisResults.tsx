
import React from 'react';
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Download, Check, AlertTriangle, Info, ExternalLink } from 'lucide-react';

const mockAnalysisData = {
  score: 75,
  keywordMatch: 68,
  format: 85,
  readability: 92,
  strengths: [
    "Strong experience section with quantifiable achievements",
    "Good educational background for the role",
    "Clear contact information",
  ],
  improvements: [
    "Add more industry-specific keywords in the skills section",
    "Include a professional summary at the beginning",
    "Quantify more achievements with specific metrics",
  ],
  missingKeywords: [
    "project management",
    "agile methodology",
    "stakeholder communication",
    "data analysis",
  ],
};

const ResumeAnalysisResults = () => {
  return (
    <div className="p-6 bg-white rounded-xl resume-shadow">
      <h2 className="text-2xl font-semibold text-resume-blue-800 mb-6">Resume Analysis Results</h2>
      
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-medium text-gray-800">Job Match Score</h3>
          <span className="text-2xl font-bold text-resume-blue-600">{mockAnalysisData.score}%</span>
        </div>
        <Progress value={mockAnalysisData.score} className="h-3 bg-gray-100" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="p-4 border rounded-lg bg-gray-50">
            <div className="text-sm text-gray-500 mb-1">Keyword Match</div>
            <div className="flex justify-between">
              <span className="font-semibold">{mockAnalysisData.keywordMatch}%</span>
              <Progress value={mockAnalysisData.keywordMatch} className="w-24 h-2 bg-gray-200" />
            </div>
          </div>
          <div className="p-4 border rounded-lg bg-gray-50">
            <div className="text-sm text-gray-500 mb-1">Format Score</div>
            <div className="flex justify-between">
              <span className="font-semibold">{mockAnalysisData.format}%</span>
              <Progress value={mockAnalysisData.format} className="w-24 h-2 bg-gray-200" />
            </div>
          </div>
          <div className="p-4 border rounded-lg bg-gray-50">
            <div className="text-sm text-gray-500 mb-1">Readability</div>
            <div className="flex justify-between">
              <span className="font-semibold">{mockAnalysisData.readability}%</span>
              <Progress value={mockAnalysisData.readability} className="w-24 h-2 bg-gray-200" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
            <Check className="h-5 w-5 text-green-500 mr-2" />
            Strengths
          </h3>
          <ul className="space-y-2">
            {mockAnalysisData.strengths.map((strength, index) => (
              <li key={index} className="flex items-start">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-500 mt-2 mr-2"></span>
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
            <AlertTriangle className="h-5 w-5 text-amber-500 mr-2" />
            Suggested Improvements
          </h3>
          <ul className="space-y-2">
            {mockAnalysisData.improvements.map((improvement, index) => (
              <li key={index} className="flex items-start">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 mr-2"></span>
                <span>{improvement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="mb-8">
        <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
          <Info className="h-5 w-5 text-resume-blue-500 mr-2" />
          Missing Keywords from Job Description
        </h3>
        <div className="flex flex-wrap gap-2">
          {mockAnalysisData.missingKeywords.map((keyword, index) => (
            <Badge key={index} variant="outline" className="bg-resume-blue-50 text-resume-blue-700 border-resume-blue-200">
              {keyword}
            </Badge>
          ))}
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Button className="bg-resume-blue-600 hover:bg-resume-blue-700">
          <Download className="h-4 w-4 mr-2" />
          Download Optimized Resume
        </Button>
        <Button variant="outline" className="border-resume-blue-200 text-resume-blue-700">
          <ExternalLink className="h-4 w-4 mr-2" />
          Get Expert Feedback
        </Button>
      </div>
    </div>
  );
};

export default ResumeAnalysisResults;
