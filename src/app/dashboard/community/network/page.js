"use client";

import { useState, useMemo } from "react";
import ProfileCard from "../../../../components/dashboard/community/ProfileCard";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  Search,
  Filter,
  Users,
  MapPin,
  GraduationCap,
  Briefcase,
  X,
  ChevronDown,
  SortAsc,
  UserCheck,
  TrendingUp,
  Network,
} from "lucide-react";

// Enhanced sample data for users
const users = [
  {
    id: 1,
    name: "Aarav Kumar",
    goal: "Aspiring Backend Developer",
    location: "Mumbai, MH",
    skills: ["Node.js", "Python", "MongoDB", "Express"],
    experience: "Student",
    university: "IIT Mumbai",
    year: "Final Year",
    connections: 127,
    isOnline: true,
    joinedDate: "2024-01-15",
    avatarUrl: "https://placehold.co/120x120/3B82F6/ffffff?text=AK",
    interests: ["Web Development", "Machine Learning", "Startups"],
    studyGroup: "Backend Bootcamp",
    verified: true,
  },
  {
    id: 2,
    name: "Diya Mehta",
    goal: "3rd Year CSE Student | Learning React",
    location: "Delhi, DL",
    skills: ["React", "JavaScript", "CSS", "HTML"],
    experience: "Student",
    university: "Delhi University",
    year: "3rd Year",
    connections: 89,
    isOnline: false,
    joinedDate: "2024-02-10",
    avatarUrl: "https://placehold.co/120x120/EC4899/ffffff?text=DM",
    interests: ["Frontend Development", "UI/UX", "Open Source"],
    studyGroup: "React Learners",
    verified: true,
  },
  {
    id: 3,
    name: "Rohan Joshi",
    goal: "Preparing for Data Science Interviews",
    location: "Bangalore, KA",
    skills: ["Python", "Pandas", "Machine Learning", "SQL"],
    experience: "Student",
    university: "IISC Bangalore",
    year: "Final Year",
    connections: 156,
    isOnline: true,
    joinedDate: "2023-11-20",
    avatarUrl: "https://placehold.co/120x120/10B981/ffffff?text=RJ",
    interests: ["Data Science", "AI", "Research"],
    studyGroup: "ML Study Circle",
    verified: true,
  },
  {
    id: 4,
    name: "Sneha Gupta",
    goal: "Frontend Developer at a Startup",
    location: "Pune, MH",
    skills: ["React", "Vue.js", "TypeScript", "Tailwind"],
    experience: "1 Year",
    university: "Pune University",
    year: "Graduate",
    connections: 203,
    isOnline: true,
    joinedDate: "2023-08-05",
    avatarUrl: "https://placehold.co/120x120/F59E0B/ffffff?text=SG",
    interests: ["Frontend", "Design Systems", "Performance"],
    studyGroup: "Frontend Masters",
    verified: true,
  },
  {
    id: 5,
    name: "Arjun Patel",
    goal: "Full Stack Developer | MERN Stack",
    location: "Ahmedabad, GJ",
    skills: ["React", "Node.js", "MongoDB", "Express"],
    experience: "Student",
    university: "NIT Surat",
    year: "4th Year",
    connections: 94,
    isOnline: false,
    joinedDate: "2024-01-30",
    avatarUrl: "https://placehold.co/120x120/8B5CF6/ffffff?text=AP",
    interests: ["Full Stack", "DevOps", "Cloud"],
    studyGroup: "MERN Developers",
    verified: false,
  },
  {
    id: 6,
    name: "Priya Sharma",
    goal: "UI/UX Designer | Portfolio Building",
    location: "Jaipur, RJ",
    skills: ["Figma", "Adobe XD", "Photoshop", "Prototyping"],
    experience: "Student",
    university: "Rajasthan University",
    year: "3rd Year",
    connections: 67,
    isOnline: true,
    joinedDate: "2024-03-12",
    avatarUrl: "https://placehold.co/120x120/EF4444/ffffff?text=PS",
    interests: ["Design", "User Research", "Accessibility"],
    studyGroup: "Design Thinkers",
    verified: false,
  },
];

const filterOptions = {
  experience: ["Student", "1 Year", "2+ Years", "Fresher"],
  skills: [
    "React",
    "Node.js",
    "Python",
    "Java",
    "JavaScript",
    "Machine Learning",
    "Data Science",
    "UI/UX",
  ],
  location: ["Mumbai", "Delhi", "Bangalore", "Pune", "Chennai", "Hyderabad"],
  year: [
    "1st Year",
    "2nd Year",
    "3rd Year",
    "4th Year",
    "Final Year",
    "Graduate",
  ],
  studyGroup: [
    "Backend Bootcamp",
    "React Learners",
    "ML Study Circle",
    "Frontend Masters",
    "MERN Developers",
    "Design Thinkers",
  ],
};

export default function PeerNetworkPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    experience: [],
    skills: [],
    location: [],
    year: [],
    studyGroup: [],
  });
  const [sortBy, setSortBy] = useState("connections"); // connections, joinedDate, name

  // Filter and search logic
  const filteredUsers = useMemo(() => {
    return users
      .filter((user) => {
        const matchesSearch =
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.goal.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.skills.some((skill) =>
            skill.toLowerCase().includes(searchTerm.toLowerCase())
          ) ||
          user.interests.some((interest) =>
            interest.toLowerCase().includes(searchTerm.toLowerCase())
          );

        const matchesFilters = Object.entries(activeFilters).every(
          ([key, values]) => {
            if (values.length === 0) return true;

            switch (key) {
              case "experience":
                return values.includes(user.experience);
              case "skills":
                return values.some((skill) => user.skills.includes(skill));
              case "location":
                return values.some((loc) => user.location.includes(loc));
              case "year":
                return values.includes(user.year);
              case "studyGroup":
                return values.includes(user.studyGroup);
              default:
                return true;
            }
          }
        );

        return matchesSearch && matchesFilters;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "connections":
            return b.connections - a.connections;
          case "joinedDate":
            return new Date(b.joinedDate) - new Date(a.joinedDate);
          case "name":
            return a.name.localeCompare(b.name);
          default:
            return 0;
        }
      });
  }, [searchTerm, activeFilters, sortBy]);

  const toggleFilter = (category, value) => {
    setActiveFilters((prev) => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter((item) => item !== value)
        : [...prev[category], value],
    }));
  };

  const clearFilters = () => {
    setActiveFilters({
      experience: [],
      skills: [],
      location: [],
      year: [],
      studyGroup: [],
    });
  };

  const activeFilterCount = Object.values(activeFilters).flat().length;
  const onlineUsers = users.filter((user) => user.isOnline).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Peer Network
            </h1>
            <p className="text-gray-400 text-lg">
              Connect with{" "}
              <span className="text-green-400 font-semibold">
                {users.length}
              </span>{" "}
              peers on a similar journey.
              <span className="text-green-400 font-semibold ml-2">
                {onlineUsers}
              </span>{" "}
              online now.
            </p>
            <div className="flex gap-2 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Live networking
              </span>
              <span>•</span>
              <span>Study groups active</span>
              <span>•</span>
              <span>Skill sharing</span>
            </div>
          </div>

          {/* Network Stats */}
          <div className="flex gap-4">
            <Card className="bg-gradient-to-r from-green-600/20 to-green-700/20 border-green-600/30">
              <CardContent className="p-4 text-center">
                <Network className="h-6 w-6 text-green-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">
                  {users.length}
                </div>
                <div className="text-xs text-green-300">Active Peers</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-r from-blue-600/20 to-blue-700/20 border-blue-600/30">
              <CardContent className="p-4 text-center">
                <UserCheck className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">
                  {onlineUsers}
                </div>
                <div className="text-xs text-blue-300">Online Now</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-r from-purple-600/20 to-purple-700/20 border-purple-600/30">
              <CardContent className="p-4 text-center">
                <GraduationCap className="h-6 w-6 text-purple-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">12</div>
                <div className="text-xs text-purple-300">Study Groups</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <Card className="bg-gradient-to-r from-gray-800 to-gray-750 border-gray-600 mb-8 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search peers by name, skills, interests, location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-900/50 border-gray-600 focus:border-green-500 text-white placeholder-gray-400 h-12"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className={`border-gray-500 hover:bg-gray-700 text-gray-300 hover:text-white h-12 ${
                    activeFilterCount > 0
                      ? "border-green-500 text-green-300"
                      : ""
                  }`}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                </Button>

                <Button
                  variant="outline"
                  className="border-gray-500 hover:bg-gray-700 text-gray-300 hover:text-white h-12"
                >
                  <SortAsc className="h-4 w-4 mr-2" />
                  Sort: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)}
                  <ChevronDown className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>

            {/* Active Filters */}
            {activeFilterCount > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {Object.entries(activeFilters).map(([category, values]) =>
                  values.map((value) => (
                    <span
                      key={`${category}-${value}`}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-green-600/20 text-green-300 text-sm rounded-full border border-green-600/30"
                    >
                      {value}
                      <button
                        onClick={() => toggleFilter(category, value)}
                        className="hover:bg-green-600/30 rounded-full p-0.5"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-gray-400 hover:text-white h-6"
                >
                  Clear all
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Filter Panel */}
        {showFilters && (
          <Card className="bg-gradient-to-r from-gray-800 to-gray-750 border-gray-600 mb-8 shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">
                Filter Peers
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {Object.entries(filterOptions).map(([category, options]) => (
                  <div key={category} className="space-y-3">
                    <h4 className="font-semibold text-white capitalize flex items-center gap-2">
                      {category === "experience" && (
                        <Briefcase className="h-4 w-4 text-blue-400" />
                      )}
                      {category === "skills" && (
                        <TrendingUp className="h-4 w-4 text-green-400" />
                      )}
                      {category === "location" && (
                        <MapPin className="h-4 w-4 text-orange-400" />
                      )}
                      {category === "year" && (
                        <GraduationCap className="h-4 w-4 text-purple-400" />
                      )}
                      {category === "studyGroup" && (
                        <Users className="h-4 w-4 text-pink-400" />
                      )}
                      {category.replace(/([A-Z])/g, " $1").trim()}
                    </h4>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {options.map((option) => (
                        <label
                          key={option}
                          className="flex items-center space-x-2 cursor-pointer text-sm hover:text-white transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={activeFilters[category].includes(option)}
                            onChange={() => toggleFilter(category, option)}
                            className="rounded border-gray-600 bg-gray-700 text-green-500 focus:ring-green-500 focus:ring-offset-0"
                          />
                          <span className="text-gray-300">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Results Count and Quick Filters */}
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p className="text-gray-400">
              Showing{" "}
              <span className="text-white font-semibold">
                {filteredUsers.length}
              </span>{" "}
              peers
              {searchTerm && (
                <>
                  {" "}
                  for "<span className="text-green-400">{searchTerm}</span>"
                </>
              )}
            </p>
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-green-400 hover:bg-green-400/10 border border-green-400/30"
            >
              Online Now ({onlineUsers})
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-blue-400 hover:bg-blue-400/10 border border-blue-400/30"
            >
              New Members
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-purple-400 hover:bg-purple-400/10 border border-purple-400/30"
            >
              Study Groups
            </Button>
          </div>
        </div>

        {/* Peer Grid */}
        {filteredUsers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredUsers.map((user) => (
              <ProfileCard key={user.id} {...user} />
            ))}
          </div>
        ) : (
          <Card className="bg-gray-800 border-gray-700 text-center py-12">
            <CardContent>
              <Users className="h-16 w-16 text-gray-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                No peers found
              </h3>
              <p className="text-gray-400 mb-4">
                Try adjusting your search criteria or filters to find more peers
                with similar interests.
              </p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  clearFilters();
                }}
                className="bg-green-600 hover:bg-green-700"
              >
                Clear all filters
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-green-600/10 to-blue-600/10 border-green-600/30 mt-12">
          <CardContent className="p-8 text-center">
            <Network className="h-12 w-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">
              Build Your Network
            </h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              Connect with peers who share your interests, join study groups,
              and grow together. The best opportunities come from the
              connections you make.
            </p>
            <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-3">
              Join Study Groups
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
