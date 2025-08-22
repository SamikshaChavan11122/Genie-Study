"use client";

import { useState } from "react";
import TimelineEvent from "../../../../components/dashboard/progress/TimelineEvent";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import {
  Rocket,
  Target,
  BookOpen,
  Code,
  Briefcase,
  Search,
  Filter,
  Calendar,
  TrendingUp,
  Clock,
  Award,
  Plus,
  Download,
  Share2,
  MapPin,
} from "lucide-react";

// Enhanced sample data for the timeline
const timelineEvents = [
  {
    id: 1,
    title: "Joined CodeXplores",
    description:
      "Started your personalized career journey with goal setting and skill assessment.",
    date: "Jan 30, 2024",
    dateTime: "2024-01-30",
    icon: Rocket,
    category: "Milestone",
    type: "achievement",
    duration: null,
    location: "Online Platform",
    status: "completed",
  },
  {
    id: 2,
    title: "Career Goal Set",
    description:
      "Defined your career objective to become a Full Stack Developer with focus on modern web technologies.",
    date: "Feb 01, 2024",
    dateTime: "2024-02-01",
    icon: Target,
    category: "Planning",
    type: "goal",
    duration: null,
    location: "Profile Setup",
    status: "completed",
  },
  {
    id: 3,
    title: "Completed HTML/CSS Basics",
    description:
      "Successfully finished the foundational web development module covering responsive design principles.",
    date: "Feb 20, 2024",
    dateTime: "2024-02-20",
    icon: BookOpen,
    category: "Learning",
    type: "course",
    duration: "3 weeks",
    location: "Online Course",
    status: "completed",
  },
  {
    id: 4,
    title: "Mastered JavaScript",
    description:
      "Achieved 95% proficiency in JavaScript fundamentals and ES6+ features through comprehensive assessment.",
    date: "Mar 15, 2024",
    dateTime: "2024-03-15",
    icon: Code,
    category: "Skill",
    type: "assessment",
    duration: "4 weeks",
    location: "Skill Lab",
    status: "completed",
  },
  {
    id: 5,
    title: "Started Learning React",
    description:
      "Enrolled in the comprehensive 'React Mastery' course covering hooks, state management, and best practices.",
    date: "Mar 18, 2024",
    dateTime: "2024-03-18",
    icon: Code,
    category: "Learning",
    type: "course",
    duration: "6 weeks",
    location: "Advanced Track",
    status: "in-progress",
  },
  {
    id: 6,
    title: "Landed First Internship",
    description:
      "Successfully secured a Web Developer Intern position at Creative Solutions after technical interviews.",
    date: "Apr 05, 2024",
    dateTime: "2024-04-05",
    icon: Briefcase,
    category: "Career",
    type: "job",
    duration: "3 months",
    location: "Creative Solutions Inc.",
    status: "current",
  },
];

const categories = [
  "All",
  "Milestone",
  "Planning",
  "Learning",
  "Skill",
  "Career",
];
const eventTypes = [
  "All",
  "achievement",
  "goal",
  "course",
  "assessment",
  "job",
];

export default function CareerTimelinePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  // Calculate stats
  const completedEvents = timelineEvents.filter(
    (e) => e.status === "completed"
  );
  const inProgressEvents = timelineEvents.filter(
    (e) => e.status === "in-progress" || e.status === "current"
  );
  const totalDuration = timelineEvents.filter((e) => e.duration).length;

  // Filter events
  const filteredEvents = timelineEvents.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || event.category === selectedCategory;
    const matchesType = selectedType === "All" || event.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Career Timeline
              </h1>
            </div>
            <p className="text-gray-400 text-lg">
              Track your professional journey and celebrate every milestone
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>{timelineEvents.length} total events</span>
              <span>•</span>
              <span>Journey started Jan 2024</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="border-gray-600 hover:bg-gray-800 text-gray-300"
            >
              <Download className="h-4 w-4 mr-2" />
              Export Timeline
            </Button>
            <Button
              variant="outline"
              className="border-gray-600 hover:bg-gray-800 text-gray-300"
            >
              <Share2 className="h-4 w-4 mr-2" />
              Share Journey
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium px-6 py-2 rounded-lg transition-all transform hover:scale-105">
              <Plus className="h-4 w-4 mr-2" />
              Add Event
            </Button>
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 border border-green-500/30 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <Award className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-400">
                  {completedEvents.length}
                </p>
                <p className="text-sm text-gray-400">Completed Events</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 border border-blue-500/30 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <TrendingUp className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-400">
                  {inProgressEvents.length}
                </p>
                <p className="text-sm text-gray-400">In Progress</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 border border-purple-500/30 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Clock className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-400">
                  {totalDuration}
                </p>
                <p className="text-sm text-gray-400">Timed Activities</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-600/20 to-orange-800/20 border border-orange-500/30 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-500/20 rounded-lg">
                <Calendar className="h-5 w-5 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-400">
                  {Math.ceil(
                    (new Date() - new Date("2024-01-30")) /
                      (1000 * 60 * 60 * 24 * 7)
                  )}
                </p>
                <p className="text-sm text-gray-400">Weeks Active</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search timeline events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-700 border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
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
                          ? "bg-blue-500 text-white"
                          : "bg-gray-700 hover:bg-gray-600 text-gray-300"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">Type:</span>
                <div className="flex gap-1">
                  {eventTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`px-3 py-1 text-xs rounded-full transition-all capitalize ${
                        selectedType === type
                          ? "bg-purple-500 text-white"
                          : "bg-gray-700 hover:bg-gray-600 text-gray-300"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="relative">
        {/* Year Markers */}
        <div className="sticky top-20 bg-gray-900/80 backdrop-blur-sm z-10 py-2 mb-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-gray-300">2024 Journey</h2>
        </div>

        {filteredEvents.length > 0 ? (
          <div className="space-y-6 relative">
            {/* Timeline Container */}
            <div className="relative">
              {filteredEvents.map((event, index) => (
                <TimelineEvent
                  key={event.id}
                  {...event}
                  isLast={index === filteredEvents.length - 1}
                  isFirst={index === 0}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
              <Clock className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-300 mb-2">
                No events found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search terms or filters
              </p>
            </div>
          </div>
        )}

        {/* Future Goals Section */}
        <div className="mt-12 p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg">
              <Target className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-xl font-semibold">Upcoming Milestones</h3>
          </div>
          <p className="text-gray-400 mb-4">
            Keep pushing forward! Here's what's coming next:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600">
              <h4 className="font-medium text-green-400 mb-2">
                Complete React Course
              </h4>
              <p className="text-sm text-gray-400">
                Finish the remaining modules and build your first full-stack
                project
              </p>
            </div>
            <div className="p-4 bg-gray-700/30 rounded-lg border border-gray-600">
              <h4 className="font-medium text-blue-400 mb-2">
                Portfolio Launch
              </h4>
              <p className="text-sm text-gray-400">
                Deploy your professional portfolio showcasing all completed
                projects
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
