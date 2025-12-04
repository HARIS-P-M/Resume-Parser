import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Upload, FileText, Trash2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface ResumeUploadProps {
  onUploadComplete?: (files: FileList) => void;
  multiple?: boolean;
}

const ResumeUpload = ({ onUploadComplete, multiple = false }: ResumeUploadProps) => {
  const [uploadedFiles, setUploadedFiles] = useState<FileList | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;

    const validTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];

    // Validate all files
    const invalidFiles = Array.from(files).filter(file => !validTypes.includes(file.type));
    if (invalidFiles.length > 0) {
      toast({
        title: "Invalid File Type",
        description: "Please upload only PDF, DOCX, or TXT files.",
        variant: "destructive",
      });
      return;
    }

    setUploadedFiles(files);
    toast({
      title: "Resumes Uploaded",
      description: `${files.length} file(s) ready for analysis.`,
    });
  };

  const handleAnalyze = async () => {
    if (!uploadedFiles) return;
    setIsLoading(true);
    onUploadComplete?.(uploadedFiles);
    setIsLoading(false);
  };

  return (
    <div className="p-6 bg-white rounded-xl resume-shadow">
      <div className="flex items-center mb-4">
        <div className="p-2 bg-resume-blue-50 rounded-lg mr-3">
          <Upload className="h-5 w-5 text-resume-blue-600" />
        </div>
        <h2 className="text-2xl font-semibold text-resume-blue-800">
          {multiple ? 'Upload Resumes' : 'Upload Resume'}
        </h2>
      </div>
      
      <input 
        type="file" 
        accept=".pdf,.doc,.docx,.txt" 
        onChange={handleChange} 
        multiple={multiple}
        className="mb-4" 
      />
      
      {uploadedFiles && (
        <div className="space-y-3 mb-4">
          {Array.from(uploadedFiles).map((file, index) => (
            <div key={index} className="flex justify-between items-center border rounded-lg p-3">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-resume-blue-600" />
                <span>{file.name}</span>
              </div>
            </div>
          ))}
          <Button variant="ghost" onClick={() => setUploadedFiles(null)} className="w-full">
            <Trash2 className="text-red-600 w-4 h-4 mr-2" />
            Clear All
          </Button>
        </div>
      )}

      <Button
        className="w-full bg-resume-blue-600 hover:bg-resume-blue-700"
        disabled={!uploadedFiles || isLoading}
        onClick={handleAnalyze}
      >
        {isLoading ? "Analyzing..." : multiple ? "Analyze Resumes" : "Analyze Resume"}
      </Button>
    </div>
  );
};

export default ResumeUpload;
