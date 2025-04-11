
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Upload, Plus, File, FileText, Trash2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const ResumeUpload = () => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    handleFiles(files);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files: FileList) => {
    if (files && files[0]) {
      const file = files[0];
      const fileType = file.type;
      
      if (fileType === 'application/pdf' || 
          fileType === 'application/msword' || 
          fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
          fileType === 'text/plain') {
        setUploadedFile(file);
        toast({
          title: "Resume uploaded successfully",
          description: `${file.name} has been uploaded and is ready for analysis.`,
        });
      } else {
        toast({
          title: "Invalid file format",
          description: "Please upload a PDF, DOCX, or TXT file.",
          variant: "destructive",
        });
      }
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    toast({
      title: "File removed",
      description: "Your resume has been removed.",
    });
  };

  return (
    <div className="p-6 bg-white rounded-xl resume-shadow">
      <h2 className="text-2xl font-semibold text-resume-blue-800 mb-4">Upload Your Resume</h2>
      
      {!uploadedFile ? (
        <div 
          className={`border-2 border-dashed rounded-lg p-10 text-center transition-colors ${
            dragActive 
              ? 'border-resume-blue-500 bg-resume-blue-50' 
              : 'border-gray-300 hover:border-resume-blue-300 hover:bg-resume-blue-50/30'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="p-4 bg-resume-blue-50 rounded-full">
              <Upload className="h-8 w-8 text-resume-blue-600" />
            </div>
            
            <div>
              <p className="text-lg font-medium text-gray-700">
                Drag and drop your resume here
              </p>
              <p className="text-gray-500 mt-1">
                Supported formats: PDF, DOCX, TXT
              </p>
            </div>
            
            <div className="relative">
              <Button type="button" className="bg-resume-blue-600 hover:bg-resume-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Browse Files
              </Button>
              <input 
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                onChange={handleChange}
                accept=".pdf,.doc,.docx,.txt"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="p-3 bg-resume-blue-50 rounded-lg mr-4">
                <FileText className="h-6 w-6 text-resume-blue-600" />
              </div>
              
              <div>
                <p className="font-medium text-gray-800">{uploadedFile.name}</p>
                <p className="text-sm text-gray-500">
                  {(uploadedFile.size / 1024).toFixed(1)} KB • {
                    uploadedFile.type === 'application/pdf' 
                      ? 'PDF' 
                      : uploadedFile.type.includes('word') 
                        ? 'DOCX' 
                        : 'TXT'
                  }
                </p>
              </div>
            </div>
            
            <Button 
              variant="ghost" 
              size="icon"
              onClick={removeFile}
              className="text-gray-500 hover:text-red-500"
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="mt-6">
            <Button type="button" className="w-full bg-resume-blue-600 hover:bg-resume-blue-700">
              Analyze Resume
            </Button>
          </div>
        </div>
      )}
      
      <div className="mt-6">
        <p className="text-sm text-gray-500">
          <span className="font-medium">Privacy Note:</span> Your resume data is encrypted and never shared with third parties.
        </p>
      </div>
    </div>
  );
};

export default ResumeUpload;
