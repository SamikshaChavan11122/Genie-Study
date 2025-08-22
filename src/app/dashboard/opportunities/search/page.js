"use client";

import React, { useState } from "react";
import JobCard from "../../../../components/dashboard/opportunity/JobCard";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";
import {
  Search,
  Filter,
  MapPin,
  Briefcase,
  Users,
  TrendingUp,
  Clock,
  Settings,
  Star,
  Building,
} from "lucide-react";

// Sample data for job recommendations
const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TCS",
    location: "Nagpur, MH (Remote OK)",
    salary: "₹3.5 - 5 LPA",
    match: 92,
    skillsMissing: 2,
    type: "Internship",
    isRemote: true,
    companySize: "Large",
    postedDays: 2,
  },
  {
    id: 2,
    title: "Junior Full Stack Developer",
    company: "Local Startup",
    location: "Pune, MH",
    salary: "₹4.0 - 6 LPA",
    match: 88,
    skillsMissing: 0,
    type: "Full-time",
    isRemote: false,
    companySize: "Startup",
    postedDays: 1,
  },
  {
    id: 3,
    title: "React Native Developer",
    company: "Infosys",
    location: "Bangalore, KA",
    salary: "₹4.2 - 5.5 LPA",
    match: 85,
    skillsMissing: 1,
    type: "Full-time",
    isRemote: false,
    companySize: "Large",
    postedDays: 3,
  },
  {
    id: 4,
    title: "Backend Developer (Python)",
    company: "Wipro",
    location: "Hyderabad, TS (Remote OK)",
    salary: "₹3.8 - 5.2 LPA",
    match: 79,
    skillsMissing: 3,
    type: "Full-time",
    isRemote: true,
    companySize: "Large",
    postedDays: 5,
  },
  {
    id: 5,
    title: "UI/UX Designer",
    company: "Zomato",
    location: "Delhi, DL",
    salary: "₹5.0 - 7.5 LPA",
    match: 75,
    skillsMissing: 2,
    type: "Full-time",
    isRemote: false,
    companySize: "Large",
    postedDays: 4,
  },
  {
    id: 6,
    title: "DevOps Engineer",
    company: "Paytm",
    location: "Noida, UP (Remote OK)",
    salary: "₹6.0 - 9.0 LPA",
    match: 82,
    skillsMissing: 4,
    type: "Full-time",
    isRemote: true,
    companySize: "Large",
    postedDays: 1,
  },
];

export default function JobSearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationTerm, setLocationTerm] = useState("");
  const [filteredJobs, setFilteredJobs] = useState(jobs);

  const handleSearch = () => {
    const filtered = jobs.filter(
      (job) =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        job.location.toLowerCase().includes(locationTerm.toLowerCase())
    );
    setFilteredJobs(filtered);
  };

  const handleApplyToJob = (jobId, jobTitle) => {
    console.log(`Applied to job: ${jobTitle} (ID: ${jobId})`);
    // Add your job application logic here
  };

  const handleViewDetails = (jobId, jobTitle) => {
    console.log(`Viewing details for: ${jobTitle} (ID: ${jobId})`);
    // Add your job details viewing logic here
  };

  const totalJobs = filteredJobs.length;
  const highMatchJobs = filteredJobs.filter((job) => job.match >= 85).length;
  const remoteJobs = filteredJobs.filter((job) => job.isRemote).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-2xl blur-3xl" />
          <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-orange-500/20 rounded-lg">
                    <Briefcase className="h-6 w-6 text-orange-400" />
                  </div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                    Job Opportunities
                  </h1>
                </div>
                <p className="text-lg text-slate-300 max-w-2xl">
                  Discover your next career opportunity from {totalJobs}{" "}
                  personalized job matches.
                </p>
              </div>

              {/* Stats Cards */}
              <div className="flex flex-wrap gap-4">
                <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/50 rounded-xl p-4 text-center min-w-[100px]">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Star className="h-4 w-4 text-amber-400" />
                    <span className="text-2xl font-bold text-white">
                      {highMatchJobs}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">High Match</p>
                </div>
                <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/50 rounded-xl p-4 text-center min-w-[100px]">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <MapPin className="h-4 w-4 text-green-400" />
                    <span className="text-2xl font-bold text-white">
                      {remoteJobs}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Remote</p>
                </div>
                <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/50 rounded-xl p-4 text-center min-w-[100px]">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <TrendingUp className="h-4 w-4 text-blue-400" />
                    <span className="text-2xl font-bold text-white">
                      {totalJobs}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Total Jobs</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Search and Filter Bar */}
        <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="flex flex-col xl:flex-row gap-4">
            {/* Search Inputs */}
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Job title, skills, or company"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-700/50 border-slate-600/50 text-white placeholder:text-slate-400 focus:border-orange-500/50 focus:ring-orange-500/20"
                />
              </div>
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="City, state, or remote"
                  value={locationTerm}
                  onChange={(e) => setLocationTerm(e.target.value)}
                  className="pl-10 bg-slate-700/50 border-slate-600/50 text-white placeholder:text-slate-400 focus:border-orange-500/50 focus:ring-orange-500/20"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleSearch}
                className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold shadow-lg hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-200"
              >
                <Search className="h-4 w-4 mr-2" />
                Find Jobs
              </Button>
              <Button
                variant="outline"
                className="border-slate-600/50 bg-slate-700/30 hover:bg-slate-600/50 text-slate-300 hover:text-white transition-all duration-200"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <Button
                variant="outline"
                className="border-slate-600/50 bg-slate-700/30 hover:bg-slate-600/50 text-slate-300 hover:text-white transition-all duration-200"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Filter Tags */}
        <div className="flex flex-wrap gap-3">
          <span className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm border border-blue-500/30 cursor-pointer hover:bg-blue-500/30 transition-colors">
            Remote Only
          </span>
          <span className="px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm border border-green-500/30 cursor-pointer hover:bg-green-500/30 transition-colors">
            90%+ Match
          </span>
          <span className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full text-sm border border-purple-500/30 cursor-pointer hover:bg-purple-500/30 transition-colors">
            Full-time
          </span>
          <span className="px-4 py-2 bg-amber-500/20 text-amber-400 rounded-full text-sm border border-amber-500/30 cursor-pointer hover:bg-amber-500/30 transition-colors">
            Fresh Grads Welcome
          </span>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {totalJobs} Job{totalJobs !== 1 ? "s" : ""} Found
            </h2>
            <p className="text-slate-400">
              Sorted by relevance and match percentage
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Clock className="h-4 w-4" />
            <span>Updated 2 hours ago</span>
          </div>
        </div>

        {/* Job Listings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              {...job}
              onApply={() => handleApplyToJob(job.id, job.title)}
              onViewDetails={() => handleViewDetails(job.id, job.title)}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <div className="mb-4">
              <Briefcase className="h-16 w-16 text-slate-600 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              No jobs found
            </h3>
            <p className="text-slate-400">
              Try adjusting your search criteria or filters
            </p>
          </div>
        )}

        {/* Load More Button */}
        {filteredJobs.length > 0 && (
          <div className="text-center py-8">
            <Button
              variant="outline"
              className="border-slate-600/50 bg-slate-700/30 hover:bg-slate-600/50 text-slate-300 hover:text-white transition-all duration-200"
            >
              Load More Jobs
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
