"use client";

import CourseCard from "../../../../components/dashboard/learning/CourseCard";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";
import {
  Search,
  Filter,
  BookOpen,
  Users,
  TrendingUp,
  Award,
  Grid3X3,
  List,
  SlidersHorizontal,
} from "lucide-react";
import { useState } from "react";

// Sample data for courses
const courses = [
  {
    title: "React Mastery: From Beginner to Pro",
    instructor: "CodeWithHarry",
    duration: "12h 30m",
    rating: 4.8,
    imageUrl: "https://placehold.co/600x400/1e293b/ffffff?text=React",
    category: "Frontend",
    level: "Intermediate",
    students: 15420,
    price: 89,
    tags: ["React", "JavaScript", "Web Development"],
  },
  {
    title: "Advanced Node.js and Express",
    instructor: "Traversy Media",
    duration: "8h 15m",
    rating: 4.9,
    imageUrl: "https://placehold.co/600x400/1e293b/ffffff?text=Node.js",
    category: "Backend",
    level: "Advanced",
    students: 12350,
    price: 79,
    tags: ["Node.js", "Express", "Backend"],
  },
  {
    title: "The Complete Python Bootcamp",
    instructor: "Jose Portilla",
    duration: "22h",
    rating: 4.7,
    imageUrl: "https://placehold.co/600x400/1e293b/ffffff?text=Python",
    category: "Programming",
    level: "Beginner",
    students: 25680,
    price: 99,
    tags: ["Python", "Programming", "Data Science"],
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    instructor: "freeCodeCamp.org",
    duration: "300h",
    rating: 4.9,
    imageUrl: "https://placehold.co/600x400/1e293b/ffffff?text=JS",
    category: "Computer Science",
    level: "Advanced",
    students: 45230,
    price: 0,
    tags: ["JavaScript", "Algorithms", "Data Structures"],
  },
  {
    title: "System Design Interview Guide",
    instructor: "Grokking the System Design Interview",
    duration: "15h",
    rating: 4.6,
    imageUrl: "https://placehold.co/600x400/1e293b/ffffff?text=System+Design",
    category: "System Design",
    level: "Expert",
    students: 8930,
    price: 149,
    tags: ["System Design", "Architecture", "Scalability"],
  },
  {
    title: "AWS Certified Solutions Architect",
    instructor: "Stephane Maarek",
    duration: "27h",
    rating: 4.7,
    imageUrl: "https://placehold.co/600x400/1e293b/ffffff?text=AWS",
    category: "Cloud Computing",
    level: "Intermediate",
    students: 18750,
    price: 129,
    tags: ["AWS", "Cloud", "Architecture"],
  },
];

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Full Stack",
  "Mobile",
  "Data Science",
  "DevOps",
];
const stats = [
  {
    icon: BookOpen,
    label: "Total Courses",
    value: "2,500+",
    color: "text-blue-400",
  },
  {
    icon: Users,
    label: "Active Students",
    value: "125K+",
    color: "text-emerald-400",
  },
  {
    icon: Award,
    label: "Expert Instructors",
    value: "450+",
    color: "text-orange-400",
  },
  {
    icon: TrendingUp,
    label: "Completion Rate",
    value: "89%",
    color: "text-purple-400",
  },
];

export default function CourseLibraryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 text-center">
          <div className="relative inline-block mb-6">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-300 bg-clip-text text-transparent">
              Course Library
            </h1>
            <div className="absolute -top-3 -right-3 flex space-x-1">
              <div className="h-3 w-3 rounded-full bg-blue-400 animate-pulse"></div>
              <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse delay-150"></div>
              <div className="h-3 w-3 rounded-full bg-orange-400 animate-pulse delay-300"></div>
            </div>
          </div>
          <p className="text-xl text-slate-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover world-class courses from industry experts. Master new
            skills and advance your career with our curated learning resources.
          </p>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 group"
              >
                <div className="flex items-center justify-center mb-3">
                  <div
                    className={`p-3 rounded-full bg-slate-700/50 group-hover:scale-110 transition-transform duration-300 ${stat.color
                      .replace("text-", "bg-")
                      .replace("400", "400/20")}`}
                  >
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
                <div className="text-center">
                  <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-6">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                type="search"
                placeholder="Search courses, instructors, topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-slate-800/50 border-slate-600/50 text-white placeholder-slate-400 focus:border-orange-400 focus:ring-orange-400/20 rounded-xl backdrop-blur-sm"
              />
            </div>

            {/* View Controls */}
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-slate-800/50 rounded-lg p-1 border border-slate-600/50">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className={`h-8 w-8 p-0 ${
                    viewMode === "grid"
                      ? "bg-orange-500 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={`h-8 w-8 p-0 ${
                    viewMode === "list"
                      ? "bg-orange-500 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>

              <Button
                variant="outline"
                className="bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-slate-700/50 hover:border-slate-500/50 rounded-xl backdrop-blur-sm"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Advanced Filters
              </Button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25"
                    : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 border border-slate-600/50 backdrop-blur-sm"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-slate-400">
            <span className="text-white font-semibold">{courses.length}</span>{" "}
            courses found
            {selectedCategory !== "All" && (
              <span>
                {" "}
                in <span className="text-orange-400">{selectedCategory}</span>
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            Sort by:
            <select className="bg-slate-800/50 border border-slate-600/50 rounded-lg px-3 py-1 text-white focus:border-orange-400 focus:outline-none">
              <option>Most Popular</option>
              <option>Highest Rated</option>
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Course Grid */}
        <div
          className={`grid gap-8 mb-12 ${
            viewMode === "grid"
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "grid-cols-1"
          }`}
        >
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} viewMode={viewMode} />
          ))}
        </div>

        {/* Load More Section */}
        <div className="text-center">
          <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-4">
              Want to see more courses?
            </h3>
            <p className="text-slate-400 mb-6 max-w-md mx-auto">
              We have thousands of courses across different technologies and
              skill levels.
            </p>
            <Button className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-3 font-semibold hover:from-orange-600 hover:to-amber-600 transition-all duration-200 shadow-lg shadow-orange-500/25 rounded-xl">
              Load More Courses
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
