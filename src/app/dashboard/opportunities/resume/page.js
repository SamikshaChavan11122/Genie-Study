"use client";

import { useState } from "react";
import ResumeSection from "../../../../components/dashboard/opportunity/ResumeSection";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import { Textarea } from "../../../../components/ui/textarea";
import { Button } from "../../../../components/ui/button";
import {
  Bot,
  Download,
  FileText,
  MapPin,
  Globe,
  Plus,
  Trash2,
  Edit3,
} from "lucide-react";

// Enhanced Work Experience Entry Component
function WorkExperienceEntry({ entry, onEdit, onDelete }) {
  return (
    <Card className="bg-gradient-to-r from-gray-800 to-gray-750 border-gray-600 hover:border-gray-500 transition-all duration-300 shadow-lg hover:shadow-xl">
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="font-bold text-lg text-white">{entry.title}</h3>
            <p className="text-sm text-blue-300 font-medium">{entry.company}</p>
            <p className="text-xs text-gray-400 flex items-center mt-1">
              <MapPin className="h-3 w-3 mr-1" />
              {entry.duration} • {entry.location}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(entry)}
              className="h-8 w-8 p-0 hover:bg-gray-700"
            >
              <Edit3 className="h-3 w-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(entry.id)}
              className="h-8 w-8 p-0 hover:bg-red-900/50 text-red-400"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
        <ul className="space-y-1">
          {entry.responsibilities.map((responsibility, index) => (
            <li key={index} className="text-sm text-gray-300 flex items-start">
              <span className="text-blue-400 mr-2 mt-1">•</span>
              {responsibility}
            </li>
          ))}
        </ul>
        {entry.technologies && (
          <div className="mt-3 flex flex-wrap gap-2">
            {entry.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-blue-600/20 text-blue-300 text-xs rounded-full border border-blue-600/30"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Enhanced Education Entry Component
function EducationEntry({ entry, onEdit, onDelete }) {
  return (
    <Card className="bg-gradient-to-r from-gray-800 to-gray-750 border-gray-600 hover:border-gray-500 transition-all duration-300 shadow-lg hover:shadow-xl">
      <CardContent className="p-5">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h3 className="font-bold text-lg text-white">{entry.degree}</h3>
            <p className="text-sm text-blue-300 font-medium">
              {entry.institution}
            </p>
            <div className="flex items-center gap-4 mt-1">
              <p className="text-xs text-gray-400">{entry.duration}</p>
              {entry.gpa && (
                <p className="text-xs text-green-400">GPA: {entry.gpa}</p>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(entry)}
              className="h-8 w-8 p-0 hover:bg-gray-700"
            >
              <Edit3 className="h-3 w-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(entry.id)}
              className="h-8 w-8 p-0 hover:bg-red-900/50 text-red-400"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ResumeBuilderPage() {
  const [personalInfo, setPersonalInfo] = useState({
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "+91 12345 67890",
    linkedin: "linkedin.com/in/priyasharma",
    location: "Mumbai, Maharashtra",
    website: "",
  });

  const [workExperience, setWorkExperience] = useState([
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "Tech Solutions Inc.",
      duration: "Jan 2023 - Jun 2023",
      location: "Mumbai, India",
      responsibilities: [
        "Developed and maintained user interfaces using React.js and TypeScript",
        "Collaborated with the design team to implement responsive web applications",
        "Optimized application performance, resulting in 30% faster load times",
        "Participated in code reviews and followed best practices for clean code",
      ],
      technologies: ["React.js", "TypeScript", "CSS3", "Git"],
    },
  ]);

  const [education, setEducation] = useState([
    {
      id: 1,
      degree: "Bachelor of Technology in Computer Science & Engineering",
      institution: "Nagpur University",
      duration: "2020 - 2024",
      gpa: "8.5/10",
    },
  ]);

  const [summary, setSummary] = useState(
    "Passionate frontend developer with hands-on experience in React.js and modern web technologies. Strong problem-solving skills and eager to contribute to innovative projects in a collaborative environment."
  );

  const handlePersonalInfoChange = (field, value) => {
    setPersonalInfo((prev) => ({ ...prev, [field]: value }));
  };

  const handleWorkExperienceEdit = (entry) => {
    // Implementation for editing work experience
    console.log("Edit work experience:", entry);
  };

  const handleWorkExperienceDelete = (id) => {
    setWorkExperience((prev) => prev.filter((exp) => exp.id !== id));
  };

  const handleEducationEdit = (entry) => {
    // Implementation for editing education
    console.log("Edit education:", entry);
  };

  const handleEducationDelete = (id) => {
    setEducation((prev) => prev.filter((edu) => edu.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Resume Form */}
          <div className="lg:col-span-2">
            {/* Header Section */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Resume Builder
              </h1>
              <p className="text-gray-400 text-lg mt-2">
                Create a professional resume with AI assistance and modern
                templates.
              </p>
            </div>

            {/* Professional Summary */}
            <ResumeSection title="Professional Summary">
              <Card className="bg-gradient-to-r from-gray-800 to-gray-750 border-gray-600 shadow-lg">
                <CardContent className="p-5">
                  <Textarea
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Write a compelling professional summary..."
                    className="bg-gray-900/50 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400 min-h-[100px] resize-none"
                  />
                </CardContent>
              </Card>
            </ResumeSection>

            {/* Contact Information */}
            <ResumeSection title="Contact Information">
              <Card className="bg-gradient-to-r from-gray-800 to-gray-750 border-gray-600 shadow-lg">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="text-gray-300 font-medium"
                      >
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        value={personalInfo.name}
                        onChange={(e) =>
                          handlePersonalInfoChange("name", e.target.value)
                        }
                        className="bg-gray-900/50 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-gray-300 font-medium"
                      >
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={personalInfo.email}
                        onChange={(e) =>
                          handlePersonalInfoChange("email", e.target.value)
                        }
                        className="bg-gray-900/50 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="text-gray-300 font-medium"
                      >
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        value={personalInfo.phone}
                        onChange={(e) =>
                          handlePersonalInfoChange("phone", e.target.value)
                        }
                        className="bg-gray-900/50 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="location"
                        className="text-gray-300 font-medium"
                      >
                        Location
                      </Label>
                      <Input
                        id="location"
                        value={personalInfo.location}
                        onChange={(e) =>
                          handlePersonalInfoChange("location", e.target.value)
                        }
                        className="bg-gray-900/50 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="linkedin"
                        className="text-gray-300 font-medium"
                      >
                        LinkedIn Profile
                      </Label>
                      <Input
                        id="linkedin"
                        value={personalInfo.linkedin}
                        onChange={(e) =>
                          handlePersonalInfoChange("linkedin", e.target.value)
                        }
                        className="bg-gray-900/50 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="website"
                        className="text-gray-300 font-medium"
                      >
                        Portfolio Website
                      </Label>
                      <Input
                        id="website"
                        value={personalInfo.website}
                        onChange={(e) =>
                          handlePersonalInfoChange("website", e.target.value)
                        }
                        placeholder="https://yourportfolio.com"
                        className="bg-gray-900/50 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ResumeSection>

            {/* Work Experience */}
            <ResumeSection title="Work Experience">
              <div className="space-y-4">
                {workExperience.map((experience) => (
                  <WorkExperienceEntry
                    key={experience.id}
                    entry={experience}
                    onEdit={handleWorkExperienceEdit}
                    onDelete={handleWorkExperienceDelete}
                  />
                ))}
              </div>
            </ResumeSection>

            {/* Education */}
            <ResumeSection title="Education">
              <div className="space-y-4">
                {education.map((edu) => (
                  <EducationEntry
                    key={edu.id}
                    entry={edu}
                    onEdit={handleEducationEdit}
                    onDelete={handleEducationDelete}
                  />
                ))}
              </div>
            </ResumeSection>
          </div>

          {/* Right Column: AI Tools & Preview */}
          <div className="lg:col-span-1">
            <Card className="bg-gradient-to-b from-gray-800 to-gray-750 border-gray-600 sticky top-20 shadow-2xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-6 text-white">
                  Tools & Actions
                </h3>
                <div className="space-y-4">
                  <Button className="w-full justify-start gap-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 h-12">
                    <Bot className="h-5 w-5" />
                    AI Keyword Suggestions
                  </Button>
                  <Button className="w-full justify-start gap-3 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 h-12">
                    <Bot className="h-5 w-5" />
                    Enhance with AI
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-3 border-gray-500 hover:bg-gray-700 text-gray-300 hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 h-12"
                  >
                    <FileText className="h-5 w-5" />
                    Change Template
                  </Button>
                  <Button className="w-full justify-start gap-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 h-12">
                    <Download className="h-5 w-5" />
                    Download as PDF
                  </Button>
                </div>

                {/* Resume Stats */}
                <div className="mt-8 p-4 bg-gray-900/50 rounded-lg border border-gray-600">
                  <h4 className="text-sm font-medium text-gray-300 mb-3">
                    Resume Score
                  </h4>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-700 rounded-full h-2">
                      <div className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full w-4/5"></div>
                    </div>
                    <span className="text-sm font-bold text-green-400">
                      85%
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    Great! Your resume is well-optimized for ATS systems.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
