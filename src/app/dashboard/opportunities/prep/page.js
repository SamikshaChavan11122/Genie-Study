"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import { Badge } from "../../../../components/ui/badge";
import {
  Trophy,
  Calendar,
  Users,
  Code,
  Clock,
  Star,
  Target,
  TrendingUp,
  Award,
  Filter,
  Search,
  UserPlus,
  Globe,
  Wallet,
} from "lucide-react";

// --- Sample Data for Competitions ---
const competitions = [
  {
    id: 1,
    title: "Innovate India AI Hackathon",
    organizer: "Govt. of India & NASSCOM",
    prize: "₹5,00,000",
    deadline: "2025-09-15T23:59:00Z",
    type: "Hackathon",
    mode: "Online",
    teamSize: "2-4 members",
    tags: ["AI/ML", "Python", "Social Impact"],
    participants: 1250,
  },
  {
    id: 2,
    title: "Flipkart Grid 5.0 - SDE Challenge",
    organizer: "Flipkart",
    prize: "Internship Offers",
    deadline: "2025-08-30T23:59:00Z",
    type: "Coding Challenge",
    mode: "Online",
    teamSize: "Individual",
    tags: ["DSA", "System Design", "Java"],
    participants: 8500,
  },
  {
    id: 3,
    title: "IIM Bangalore - Case Study Competition",
    organizer: "IIM Bangalore",
    prize: "₹2,00,000",
    deadline: "2025-09-05T23:59:00Z",
    type: "Case Study",
    mode: "Hybrid",
    teamSize: "3-5 members",
    tags: ["Business", "Strategy", "Marketing"],
    participants: 450,
  },
  {
    id: 4,
    title: "Smart India Hackathon (SIH)",
    organizer: "Ministry of Education",
    prize: "₹1,00,000 per problem",
    deadline: "2025-09-10T23:59:00Z",
    type: "Hackathon",
    mode: "Offline",
    teamSize: "6 members",
    tags: ["Hardware", "Software", "Innovation"],
    participants: 25000,
  },
];

// --- Competition Card Component ---
const CompetitionCard = ({ competition }) => {
  const deadlineDate = new Date(competition.deadline);
  const isUrgent = (deadlineDate - new Date()) / (1000 * 60 * 60 * 24) < 7; // Less than 7 days left

  return (
    <Card className="group relative overflow-hidden bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 hover:border-orange-500/30 transition-all duration-300 flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <Badge
              variant="outline"
              className={`mb-2 ${
                competition.mode === "Online"
                  ? "border-blue-400/30 text-blue-300"
                  : "border-purple-400/30 text-purple-300"
              }`}
            >
              {competition.mode}
            </Badge>
            <CardTitle className="text-xl text-white group-hover:text-orange-400 transition-colors">
              {competition.title}
            </CardTitle>
            <CardDescription className="text-gray-400 mt-1">
              by {competition.organizer}
            </CardDescription>
          </div>
          <Trophy className="h-8 w-8 text-yellow-500/50 group-hover:text-yellow-400 transition-colors shrink-0" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4 flex-grow">
        <div className="flex flex-wrap gap-2">
          {competition.tags.map((tag) => (
            <Badge key={tag} className="bg-gray-700 text-gray-300">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-300 pt-4 border-t border-gray-700">
          <div className="flex items-center gap-2">
            <Wallet className="h-4 w-4 text-green-400" /> Prize:{" "}
            <span className="font-semibold text-white">
              {competition.prize}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-blue-400" /> Team:{" "}
            <span className="font-semibold text-white">
              {competition.teamSize}
            </span>
          </div>
          <div
            className={`flex items-center gap-2 ${
              isUrgent ? "text-red-400" : ""
            }`}
          >
            <Clock className="h-4 w-4" /> Deadline:{" "}
            <span className="font-semibold text-white">
              {deadlineDate.toLocaleDateString("en-IN")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-purple-400" /> Participants:{" "}
            <span className="font-semibold text-white">
              {competition.participants.toLocaleString()}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button
          variant="outline"
          className="flex-1 border-gray-600 bg-gray-700/50 hover:bg-gray-700 text-gray-300 hover:text-white"
        >
          <UserPlus className="h-4 w-4 mr-2" /> Find a Team
        </Button>
        <Button className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/20">
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
};

export default function CompetitionsPage() {
  const [filter, setFilter] = useState("all");

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header Section */}
        <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 text-center">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent rounded-2xl" />
          <div className="relative">
            <div className="inline-block p-3 bg-orange-500/20 rounded-xl mb-4 border border-orange-500/30">
              <Trophy className="h-8 w-8 text-orange-400" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-white to-orange-300 bg-clip-text text-transparent">
              Hackathons & Competitions
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto mt-3">
              Showcase your skills, build amazing projects, and win exciting
              prizes. Find your next challenge here.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-orange-400 mb-2">15+</div>
              <p className="text-gray-400">Upcoming Events</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">
                ₹20 Lakh+
              </div>
              <p className="text-gray-400">Total Prize Money</p>
            </CardContent>
          </Card>
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-6 text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">500+</div>
              <p className="text-gray-400">Teams Formed</p>
            </CardContent>
          </Card>
        </div>

        {/* Featured Hackathon */}
        <Card className="group relative overflow-hidden bg-gradient-to-br from-blue-900/30 to-purple-900/30 backdrop-blur-sm border border-blue-500/30 hover:border-blue-400/50 transition-all">
          <CardHeader>
            <Badge>Featured Event</Badge>
            <CardTitle className="text-3xl font-bold text-white mt-2">
              Smart India Hackathon (SIH)
            </CardTitle>
            <CardDescription className="text-blue-200 text-base">
              A nationwide initiative to provide students a platform to solve
              some of the pressing problems we face in our daily lives.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-wrap gap-4 text-white">
              <div className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-green-400" />
                <span>Prizes worth ₹1 Cr+</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-purple-400" />
                <span>Nationwide Event</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-red-400" />
                <span>Deadline: 10 Sep 2025</span>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold shadow-lg">
              Register Your Team
            </Button>
          </CardContent>
        </Card>

        {/* Filter and Content Section */}
        <div>
          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <h2 className="text-2xl font-bold text-white">All Competitions</h2>
            <div className="flex gap-2 p-1 bg-gray-800 rounded-lg border border-gray-700">
              {["All", "Hackathon", "Coding Challenge", "Case Study"].map(
                (type) => (
                  <button
                    key={type}
                    onClick={() => setFilter(type)}
                    className={`px-3 py-1.5 text-sm rounded-md transition-all ${
                      filter === type
                        ? "bg-orange-500/80 text-white"
                        : "text-gray-300 hover:bg-gray-700"
                    }`}
                  >
                    {type}
                  </button>
                )
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {competitions
              .filter((c) => filter === "All" || c.type === filter)
              .map((comp) => (
                <CompetitionCard key={comp.id} competition={comp} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
