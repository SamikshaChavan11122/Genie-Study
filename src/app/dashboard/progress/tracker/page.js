"use client";

import { useState } from "react";
import SkillProgressCard from "../../../../components/dashboard/progress/SkillProgressCard";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import {
  Code,
  Database,
  Wind,
  BrainCircuit,
  Search,
  Plus,
  Filter,
  TrendingUp,
  Target,
  Award,
  BookOpen,
  Zap,
} from "lucide-react";

// Sample data for skills with enhanced information
const skills = [
  {
    id: 1,
    skill: "React",
    level: "Intermediate",
    progress: 75,
    icon: Code,
    category: "Frontend",
    timeSpent: "120 hours",
    lastPracticed: "2 days ago",
    streak: 15,
    nextMilestone: "Advanced Level",
    color: "#61DAFB",
  },
  {
    id: 2,
    skill: "Python",
    level: "Advanced",
    progress: 90,
    icon: Code,
    category: "Backend",
    timeSpent: "200 hours",
    lastPracticed: "1 day ago",
    streak: 30,
    nextMilestone: "Expert Level",
    color: "#3776AB",
  },
  {
    id: 3,
    skill: "Node.js",
    level: "Beginner",
    progress: 40,
    icon: Code,
    category: "Backend",
    timeSpent: "45 hours",
    lastPracticed: "3 days ago",
    streak: 8,
    nextMilestone: "Intermediate Level",
    color: "#339933",
  },
  {
    id: 4,
    skill: "MongoDB",
    level: "Beginner",
    progress: 35,
    icon: Database,
    category: "Database",
    timeSpent: "30 hours",
    lastPracticed: "5 days ago",
    streak: 5,
    nextMilestone: "Intermediate Level",
    color: "#47A248",
  },
  {
    id: 5,
    skill: "Tailwind CSS",
    level: "Intermediate",
    progress: 80,
    icon: Wind,
    category: "Frontend",
    timeSpent: "80 hours",
    lastPracticed: "1 day ago",
    streak: 22,
    nextMilestone: "Advanced Level",
    color: "#06B6D4",
  },
  {
    id: 6,
    skill: "Data Structures",
    level: "Intermediate",
    progress: 65,
    icon: BrainCircuit,
    category: "Computer Science",
    timeSpent: "95 hours",
    lastPracticed: "2 days ago",
    streak: 12,
    nextMilestone: "Advanced Level",
    color: "#8B5CF6",
  },
];

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Computer Science",
];
const levels = ["All", "Beginner", "Intermediate", "Advanced"];

export default function SkillTrackerPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");

  // Calculate overall stats
  const totalSkills = skills.length;
  const averageProgress = Math.round(
    skills.reduce((sum, skill) => sum + skill.progress, 0) / totalSkills
  );
  const totalTimeSpent = skills.reduce(
    (sum, skill) => sum + parseInt(skill.timeSpent),
    0
  );
  const activeStreaks = skills.filter((skill) => skill.streak > 0).length;

  // Filter skills based on search and filters
  const filteredSkills = skills.filter((skill) => {
    const matchesSearch = skill.skill
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || skill.category === selectedCategory;
    const matchesLevel =
      selectedLevel === "All" || skill.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-[#FF9933] to-[#FFB866] rounded-lg">
                <Target className="h-6 w-6 text-black" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Skill Tracker
              </h1>
            </div>
            <p className="text-gray-400 text-lg">
              Monitor your progress and master new technologies
            </p>
          </div>

          <div className="flex gap-3">
            <Button className="bg-gradient-to-r from-[#FF9933] to-[#FFB866] hover:from-[#FFB866] hover:to-[#FF9933] text-black font-medium px-6 py-2 rounded-lg transition-all transform hover:scale-105">
              <Plus className="h-4 w-4 mr-2" />
              Add Skill
            </Button>
            <Button
              variant="outline"
              className="border-gray-600 hover:bg-gray-800 text-gray-300"
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Learning Path
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 border border-blue-500/30 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Target className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-400">
                  {totalSkills}
                </p>
                <p className="text-sm text-gray-400">Total Skills</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 border border-green-500/30 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-400">
                  {averageProgress}%
                </p>
                <p className="text-sm text-gray-400">Avg Progress</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 border border-purple-500/30 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Zap className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-400">
                  {activeStreaks}
                </p>
                <p className="text-sm text-gray-400">Active Streaks</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-600/20 to-orange-800/20 border border-orange-500/30 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-500/20 rounded-lg">
                <Award className="h-5 w-5 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-400">
                  {totalTimeSpent}h
                </p>
                <p className="text-sm text-gray-400">Time Invested</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-700 border-gray-600 focus:border-[#FF9933] focus:ring-1 focus:ring-[#FF9933]"
              />
            </div>

            <div className="flex items-center gap-4 w-full lg:w-auto">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-400">Category:</span>
                <div className="flex gap-1">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1 text-xs rounded-full transition-all ${
                        selectedCategory === category
                          ? "bg-[#FF9933] text-black"
                          : "bg-gray-700 hover:bg-gray-600 text-gray-300"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">Level:</span>
                <div className="flex gap-1">
                  {levels.map((level) => (
                    <button
                      key={level}
                      onClick={() => setSelectedLevel(level)}
                      className={`px-3 py-1 text-xs rounded-full transition-all ${
                        selectedLevel === level
                          ? "bg-[#FF9933] text-black"
                          : "bg-gray-700 hover:bg-gray-600 text-gray-300"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.length > 0 ? (
          filteredSkills.map((skill) => (
            <SkillProgressCard key={skill.id} {...skill} />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
              <Search className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-300 mb-2">
                No skills found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search terms or filters
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
