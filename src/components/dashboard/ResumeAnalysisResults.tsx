import React from 'react';
import { CheckCircle, AlertCircle, ArrowUpCircle } from 'lucide-react';

interface AnalysisResult {
  fileName?: string;
  match_score: number;
  missing_keywords: string[];
  key_matches: string[];
  suggestions: string[];
}

interface ResumeAnalysisResultsProps {
  analysisResult: AnalysisResult;
}

const ResumeAnalysisResults: React.FC<ResumeAnalysisResultsProps> = ({ analysisResult }) => {
  const score = analysisResult?.match_score ?? 0;
  const missing = analysisResult?.missing_keywords ?? [];
  const fileName = analysisResult?.fileName ?? 'Resume';
  const suggestions = analysisResult?.suggestions?.length > 0 
    ? analysisResult.suggestions 
    : [
        'Add keywords like "robust server-side logic" to highlight your experience in building scalable backend systems.',
        'Incorporate "various platforms" to demonstrate your versatility across cloud or on-premise environments.',
        'Include "MySQL" and "PostgreSQL" in your skills section to emphasize proficiency with relational databases.',
        'Use phrases like "this role" in your resume summary to align your experience with the job description.',
        'Highlight quantifiable achievements, such as "Optimized database queries to reduce latency by 25%".',
        'Add relevant certifications, such as AWS Certified Developer or Oracle Database certifications.',
        'Tailor your resume to showcase teamwork and communication skills for collaborative development roles.',
      ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = (score: number) => {
    if (score >= 80) return 'Excellent match! Your resume aligns well with the job requirements.';
    if (score >= 50) return 'Moderate match. Consider incorporating the suggestions below.';
    return 'Low match. Significant improvements are needed to stand out.';
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg max-w-2xl mx-auto">
      <h3 className="text-2xl font-semibold text-blue-800 mb-6">Resume Analysis Results</h3>

      {/* Match Score */}
      <div className="mb-6" aria-labelledby="match-score">
        <h4 id="match-score" className="font-medium text-gray-800 mb-2">Match Score</h4>
        <div className="flex items-center flex-wrap">
          <span className={`text-3xl font-bold ${getScoreColor(score)} mr-4`}>
            {score}%
          </span>
          <span className="text-sm text-gray-600 sm:text-base">
            {getScoreMessage(score)}
          </span>
        </div>
      </div>

      {/* Matching Keywords */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-800 mb-3 flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" aria-hidden="true" />
          Matching Keywords
        </h4>
        {analysisResult.key_matches?.length > 0 ? (
          <div className="flex flex-wrap gap-2" role="list">
            {analysisResult.key_matches.map((keyword, index) => (
              <span
                key={index}
                className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                role="listitem"
              >
                {keyword}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-sm">No matching keywords found.</p>
        )}
      </div>

      {/* Missing Keywords */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-800 mb-3 flex items-center">
          <AlertCircle className="h-5 w-5 text-yellow-500 mr-2" aria-hidden="true" />
          Missing Keywords
        </h4>
        {missing.length > 0 ? (
          <div className="flex flex-wrap gap-2" role="list">
            {missing.map((keyword, index) => (
              <span
                key={index}
                className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium"
                role="listitem"
              >
                {keyword}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-sm">No missing keywords detected. Great job!</p>
        )}
      </div>

      {/* Suggestions */}
      <div>
        <h4 className="font-medium text-gray-800 mb-4 flex items-center">
          <ArrowUpCircle className="h-5 w-5 text-blue-600 mr-2" aria-hidden="true" />
          Suggestions for Improvement
        </h4>
        {suggestions.length > 0 ? (
          <ul className="list-none space-y-4" role="list">
            {suggestions.map((suggestion, index) => (
              <li key={index} className="flex items-start" role="listitem">
                <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="text-gray-700 text-sm sm:text-base leading-relaxed">{suggestion}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600 text-sm">No additional suggestions at this time.</p>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalysisResults;