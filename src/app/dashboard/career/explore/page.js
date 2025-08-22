"use client";

import { useState, useMemo, useCallback } from "react";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { Progress } from "../../../../components/ui/progress";
import {
  FileUp,
  BookOpen,
  Sparkles,
  Zap,
  CheckCircle,
  FileText,
  Clock,
  Circle,
  X,
} from "lucide-react";

// --- Sample Data for Upload History ---
const uploadHistory = [
  {
    id: 1,
    fileName: "Physics_Chapter_4_Notes.pdf",
    subject: "Physics",
    status: "Completed",
    features: ["Flashcards", "Quiz"],
    date: "2025-08-20T10:30:00Z",
  },
  {
    id: 2,
    fileName: "Indian_History_Summary.docx",
    subject: "History",
    status: "Completed",
    features: ["Summary", "AI Tutor"],
    date: "2025-08-18T14:45:00Z",
  },
  {
    id: 3,
    fileName: "Calc_Formulas.jpg",
    subject: "Mathematics",
    status: "Failed",
    features: ["Flashcards"],
    date: "2025-08-17T09:10:00Z",
  },
];

export default function UploadContentPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [formState, setFormState] = useState({
    title: "",
    subject: "",
    language: "English",
    generateQuiz: true,
    generateFlashcards: true,
    summarize: false,
    enableAITutor: false,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (file) => {
    if (
      file &&
      (file.type === "application/pdf" || file.type.startsWith("image/"))
    ) {
      setSelectedFile(file);
      setUploadProgress(0);
    } else {
      alert("Please upload a PDF or an image file (e.g., JPEG, PNG).");
      setSelectedFile(null);
    }
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = () => {
    if (!selectedFile || !formState.subject) {
      alert("Please select a file and a subject.");
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload and processing
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsUploading(false);
          setUploadProgress(100);
          console.log("File uploaded and processed:", {
            file: selectedFile.name,
            ...formState,
          });
          setSelectedFile(null); // Clear file after successful upload
          alert("Content uploaded and processed successfully!");
        }, 500);
      }
    }, 200);
  };

  return (
    <div className="space-y-8 min-h-screen container mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full">
          <FileUp className="h-4 w-4 text-purple-500" />
          <span className="text-purple-400 text-sm font-medium">
            Personalize Your Learning
          </span>
        </div>
        <h1 className="text-5xl font-bold text-white leading-tight">
          Upload Your Learning <span className="text-purple-400">Content</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
          Turn your books, PDFs, and handwritten notes into interactive quizzes,
          flashcards, and more with our RAG-powered AI.
        </p>
      </div>

      {/* Main Upload Area */}
      <Card className="bg-gray-800/80 p-8 rounded-xl border-2 border-dashed border-gray-600 transition-colors duration-300 hover:border-purple-500/50">
        <CardContent className="space-y-6">
          <div
            className={`flex flex-col items-center justify-center p-12 rounded-lg transition-all duration-300 border-2 border-dashed ${
              isDragging
                ? "bg-purple-600/20 border-purple-500/50"
                : "bg-gray-800/50 border-gray-700"
            }`}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
          >
            <FileText className="h-16 w-16 text-gray-500 mb-4" />
            <p className="text-gray-300 font-medium">
              Drag & Drop your file here
            </p>
            <p className="text-gray-500 text-sm">
              or click to browse. (PDF, JPG, PNG)
            </p>
            <Input
              type="file"
              className="hidden"
              id="file-upload"
              onChange={(e) => handleFileChange(e.target.files[0])}
              accept=".pdf, .jpg, .jpeg, .png"
            />
            <Button asChild className="mt-4 bg-purple-600 hover:bg-purple-700">
              <label htmlFor="file-upload">Select File</label>
            </Button>
          </div>

          {selectedFile && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white">File Details</h2>
              <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                <span className="text-gray-300">
                  {selectedFile.name} (
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                </span>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="text-gray-400 hover:text-red-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {isUploading && (
                <div className="space-y-2">
                  <p className="text-sm text-gray-400">
                    Processing... {uploadProgress}%
                  </p>
                  <Progress
                    value={uploadProgress}
                    className="w-full bg-gray-700"
                    indicatorClassName="bg-purple-500 transition-all duration-500"
                  />
                </div>
              )}
            </div>
          )}

          {/* Upload Settings and AI Options */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white">
              Content & AI Generation Settings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="title"
                  className="text-sm font-medium text-gray-300"
                >
                  Content Title
                </label>
                <Input
                  id="title"
                  name="title"
                  value={formState.title}
                  onChange={handleInputChange}
                  placeholder="e.g., 'Chapter 3: Thermodynamics'"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="subject"
                  className="text-sm font-medium text-gray-300"
                >
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  value={formState.subject}
                  onChange={handleInputChange}
                  placeholder="e.g., 'Physics'"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500"
                />
              </div>
            </div>
            <div className="space-y-2 pt-4">
              <p className="text-sm font-medium text-gray-300">
                AI Features to Generate
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <label className="flex items-center space-x-2 text-sm text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    name="generateQuiz"
                    checked={formState.generateQuiz}
                    onChange={handleInputChange}
                    className="rounded border-gray-600 bg-gray-700 text-purple-500 focus:ring-purple-500"
                  />
                  <span>Quiz</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    name="generateFlashcards"
                    checked={formState.generateFlashcards}
                    onChange={handleInputChange}
                    className="rounded border-gray-600 bg-gray-700 text-purple-500 focus:ring-purple-500"
                  />
                  <span>Flashcards</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    name="summarize"
                    checked={formState.summarize}
                    onChange={handleInputChange}
                    className="rounded border-gray-600 bg-gray-700 text-purple-500 focus:ring-purple-500"
                  />
                  <span>Summary</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    name="enableAITutor"
                    checked={formState.enableAITutor}
                    onChange={handleInputChange}
                    className="rounded border-gray-600 bg-gray-700 text-purple-500 focus:ring-purple-500"
                  />
                  <span>AI Tutor</span>
                </label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Button */}
      <div className="flex justify-center">
        <Button
          onClick={handleUpload}
          disabled={isUploading || !selectedFile}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 text-lg rounded-xl transition-all duration-300 transform hover:scale-105"
        >
          <Sparkles className="h-5 w-5 mr-2" />
          {isUploading ? "Processing..." : "Start Generation"}
        </Button>
      </div>

      {/* Upload History */}
      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Clock className="h-6 w-6 text-gray-400" />
          Your Upload History
        </h2>
        <div className="space-y-4">
          {uploadHistory.length > 0 ? (
            uploadHistory.map((item) => (
              <Card
                key={item.id}
                className={`bg-gray-800 border-gray-700 transition-all duration-300 ${
                  item.status === "Failed"
                    ? "border-red-500/30"
                    : "hover:border-purple-500/30"
                }`}
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <FileText className="h-8 w-8 text-gray-500 shrink-0" />
                    <div className="space-y-1">
                      <p className="text-white font-medium">{item.fileName}</p>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
                        <Badge
                          variant="outline"
                          className="text-gray-400 border-gray-600"
                        >
                          {item.subject}
                        </Badge>
                        {item.features.map((f) => (
                          <Badge
                            key={f}
                            variant="outline"
                            className="text-purple-300 bg-purple-500/10 border-purple-500/30"
                          >
                            {f}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500 hidden sm:block">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                    <Badge
                      variant={
                        item.status === "Completed" ? "default" : "destructive"
                      }
                      className={`${
                        item.status === "Completed"
                          ? "bg-green-500/20 text-green-300"
                          : "bg-red-500/20 text-red-300"
                      }`}
                    >
                      <Circle
                        className={`h-2 w-2 mr-2 ${
                          item.status === "Completed"
                            ? "fill-green-400 text-green-400"
                            : "fill-red-400 text-red-400"
                        }`}
                      />
                      {item.status}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No upload history found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
