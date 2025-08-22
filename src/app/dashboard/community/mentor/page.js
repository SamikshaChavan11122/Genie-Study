"use client";

import { useState, useMemo } from "react";
import MentorCard from "../../../../components/dashboard/community/MentorCard";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import {
  Search,
  Filter,
  Users,
  TrendingUp,
  Award,
  MapPin,
  X,
  ChevronDown,
  SortAsc,
} from "lucide-react";

// Enhanced sample data for mentors
const mentors = [
  {
    id: 1,
    name: "Rahul Sharma",
    title: "Senior Frontend Developer",
    company: "Google",
    experience: "5 YOE",
    specialties: ["Frontend", "React", "TypeScript", "JavaScript"],
    rating: 4.9,
    reviews: 127,
    sessions: 340,
    location: "Bangalore, India",
    price: "₹2,000/session",
    availability: "Available",
    imageUrl: "https://placehold.co/120x120/3B82F6/ffffff?text=RS",
    verified: true,
    responseTime: "< 2 hours",
  },
  {
    id: 2,
    name: "Anjali Singh",
    title: "Product Manager",
    company: "Microsoft",
    experience: "7 YOE",
    specialties: ["Product Strategy", "Agile", "UX Design", "Analytics"],
    rating: 4.8,
    reviews: 95,
    sessions: 278,
    location: "Hyderabad, India",
    price: "₹2,500/session",
    availability: "Busy",
    imageUrl: "https://placehold.co/120x120/EC4899/ffffff?text=AS",
    verified: true,
    responseTime: "< 4 hours",
  },
  {
    id: 3,
    name: "Vikram Reddy",
    title: "Data Scientist",
    company: "Amazon",
    experience: "4 YOE",
    specialties: ["Machine Learning", "Python", "SQL", "Deep Learning"],
    rating: 4.9,
    reviews: 156,
    sessions: 412,
    location: "Mumbai, India",
    price: "₹1,800/session",
    availability: "Available",
    imageUrl: "https://placehold.co/120x120/10B981/ffffff?text=VR",
    verified: true,
    responseTime: "< 1 hour",
  },
  {
    id: 4,
    name: "Priya Patel",
    title: "Full Stack Developer",
    company: "Zomato",
    experience: "3 YOE",
    specialties: ["Node.js", "React", "MongoDB", "AWS"],
    rating: 4.7,
    reviews: 73,
    sessions: 189,
    location: "Delhi, India",
    price: "₹1,500/session",
    availability: "Available",
    imageUrl: "https://placehold.co/120x120/F59E0B/ffffff?text=PP",
    verified: true,
    responseTime: "< 3 hours",
  },
  {
    id: 5,
    name: "Arjun Kumar",
    title: "DevOps Engineer",
    company: "Netflix",
    experience: "6 YOE",
    specialties: ["Docker", "Kubernetes", "AWS", "CI/CD"],
    rating: 4.8,
    reviews: 89,
    sessions: 245,
    location: "Pune, India",
    price: "₹2,200/session",
    availability: "Available",
    imageUrl: "https://placehold.co/120x120/8B5CF6/ffffff?text=AK",
    verified: true,
    responseTime: "< 2 hours",
  },
  {
    id: 6,
    name: "Sneha Gupta",
    title: "UI/UX Designer",
    company: "Adobe",
    experience: "4 YOE",
    specialties: ["Figma", "Design Systems", "User Research", "Prototyping"],
    rating: 4.9,
    reviews: 112,
    sessions: 298,
    location: "Chennai, India",
    price: "₹1,800/session",
    availability: "Available",
    imageUrl: "https://placehold.co/120x120/EF4444/ffffff?text=SG",
    verified: true,
    responseTime: "< 1 hour",
  },
];

const filterOptions = {
  experience: ["1-2 YOE", "3-4 YOE", "5-7 YOE", "8+ YOE"],
  specialties: [
    "Frontend",
    "Backend",
    "Full Stack",
    "Data Science",
    "Product Management",
    "Design",
    "DevOps",
  ],
  availability: ["Available", "Busy"],
  company: [
    "Google",
    "Microsoft",
    "Amazon",
    "Netflix",
    "Adobe",
    "Zomato",
    "Startup",
  ],
  priceRange: ["₹1,000-₹1,500", "₹1,500-₹2,000", "₹2,000-₹2,500", "₹2,500+"],
};

export default function FindMentorPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    experience: [],
    specialties: [],
    availability: [],
    company: [],
    priceRange: [],
  });
  const [sortBy, setSortBy] = useState("rating"); // rating, price, experience

  // Filter and search logic
  const filteredMentors = useMemo(() => {
    return mentors
      .filter((mentor) => {
        const matchesSearch =
          mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          mentor.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          mentor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          mentor.specialties.some((skill) =>
            skill.toLowerCase().includes(searchTerm.toLowerCase())
          );

        const matchesFilters = Object.entries(activeFilters).every(
          ([key, values]) => {
            if (values.length === 0) return true;

            switch (key) {
              case "experience":
                return values.includes(mentor.experience);
              case "specialties":
                return values.some((specialty) =>
                  mentor.specialties.includes(specialty)
                );
              case "availability":
                return values.includes(mentor.availability);
              case "company":
                return values.includes(mentor.company);
              case "priceRange":
                // Simple price range matching - would need more sophisticated logic in real app
                return values.length === 0; // Placeholder
              default:
                return true;
            }
          }
        );

        return matchesSearch && matchesFilters;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "rating":
            return b.rating - a.rating;
          case "price":
            return (
              parseInt(a.price.replace(/[^\d]/g, "")) -
              parseInt(b.price.replace(/[^\d]/g, ""))
            );
          case "experience":
            return parseInt(b.experience) - parseInt(a.experience);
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
      specialties: [],
      availability: [],
      company: [],
      priceRange: [],
    });
  };

  const activeFilterCount = Object.values(activeFilters).flat().length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Find Your Mentor
            </h1>
            <p className="text-gray-400 text-lg">
              Connect with{" "}
              <span className="text-blue-400 font-semibold">
                {mentors.length}
              </span>{" "}
              verified industry experts ready to guide your career.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="flex gap-4">
            <Card className="bg-gradient-to-r from-blue-600/20 to-blue-700/20 border-blue-600/30">
              <CardContent className="p-4 text-center">
                <Users className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">
                  {mentors.length}
                </div>
                <div className="text-xs text-blue-300">Available Mentors</div>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-r from-green-600/20 to-green-700/20 border-green-600/30">
              <CardContent className="p-4 text-center">
                <Award className="h-6 w-6 text-green-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">4.8</div>
                <div className="text-xs text-green-300">Avg Rating</div>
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
                  placeholder="Search by name, skill, company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-gray-900/50 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400 h-12"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className={`border-gray-500 hover:bg-gray-700 text-gray-300 hover:text-white h-12 ${
                    activeFilterCount > 0 ? "border-blue-500 text-blue-300" : ""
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
                      className="inline-flex items-center gap-1 px-3 py-1 bg-blue-600/20 text-blue-300 text-sm rounded-full border border-blue-600/30"
                    >
                      {value}
                      <button
                        onClick={() => toggleFilter(category, value)}
                        className="hover:bg-blue-600/30 rounded-full p-0.5"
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {Object.entries(filterOptions).map(([category, options]) => (
                  <div key={category} className="space-y-3">
                    <h3 className="font-semibold text-white capitalize">
                      {category.replace(/([A-Z])/g, " $1").trim()}
                    </h3>
                    <div className="space-y-2">
                      {options.map((option) => (
                        <label
                          key={option}
                          className="flex items-center space-x-2 cursor-pointer text-sm"
                        >
                          <input
                            type="checkbox"
                            checked={activeFilters[category].includes(option)}
                            onChange={() => toggleFilter(category, option)}
                            className="rounded border-gray-600 bg-gray-700 text-blue-500 focus:ring-blue-500 focus:ring-offset-0"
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

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-400">
            Showing{" "}
            <span className="text-white font-semibold">
              {filteredMentors.length}
            </span>{" "}
            mentors
            {searchTerm && (
              <>
                {" "}
                for "<span className="text-blue-400">{searchTerm}</span>"
              </>
            )}
          </p>
        </div>

        {/* Mentor Grid */}
        {filteredMentors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMentors.map((mentor) => (
              <MentorCard key={mentor.id} {...mentor} />
            ))}
          </div>
        ) : (
          <Card className="bg-gray-800 border-gray-700 text-center py-12">
            <CardContent>
              <Users className="h-16 w-16 text-gray-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                No mentors found
              </h3>
              <p className="text-gray-400 mb-4">
                Try adjusting your search criteria or filters to find more
                mentors.
              </p>
              <Button
                onClick={() => {
                  setSearchTerm("");
                  clearFilters();
                }}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Clear all filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
