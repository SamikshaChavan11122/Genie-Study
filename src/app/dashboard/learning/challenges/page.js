"use client";

import React from "react";
import ChallengeCard from "../../../../components/dashboard/learning/ChallengeCard";
import { Trophy, Calendar, Target, TrendingUp } from "lucide-react";

// Sample data for challenges
const todayChallenge = {
  id: "today-1",
  title: "Two Sum Problem",
  category: "Algorithms",
  difficulty: "Easy",
  time: 15,
  isCompleted: false,
};

const pastChallenges = [
  {
    id: "past-1",
    title: "CSS Flexbox Layout",
    category: "Frontend",
    difficulty: "Easy",
    time: 10,
    isCompleted: true,
  },
  {
    id: "past-2",
    title: "Validate a BST",
    category: "Data Structures",
    difficulty: "Medium",
    time: 20,
    isCompleted: true,
  },
  {
    id: "past-3",
    title: "SQL Subqueries",
    category: "Databases",
    difficulty: "Medium",
    time: 15,
    isCompleted: true,
  },
  {
    id: "past-4",
    title: "React State Management",
    category: "Frontend",
    difficulty: "Hard",
    time: 30,
    isCompleted: false,
  },
];

export default function DailyChallengesPage() {
  const handleStartChallenge = (challengeId, challengeTitle) => {
    console.log(`Starting challenge: ${challengeTitle} (ID: ${challengeId})`);
    // Add your challenge start logic here
  };

  const completedCount = pastChallenges.filter(
    (challenge) => challenge.isCompleted
  ).length;
  const totalChallenges = pastChallenges.length;
  const completionRate = Math.round((completedCount / totalChallenges) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur-3xl" />
          <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-orange-500/20 rounded-lg">
                    <Target className="h-6 w-6 text-orange-400" />
                  </div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                    Daily Challenges
                  </h1>
                </div>
                <p className="text-lg text-slate-300 max-w-2xl">
                  Sharpen your skills with a new challenge every day. Build
                  consistency and level up your programming expertise.
                </p>
              </div>

              {/* Stats Cards */}
              <div className="flex gap-4">
                <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/50 rounded-xl p-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Trophy className="h-4 w-4 text-amber-400" />
                    <span className="text-2xl font-bold text-white">
                      {completedCount}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Completed</p>
                </div>
                <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/50 rounded-xl p-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <TrendingUp className="h-4 w-4 text-green-400" />
                    <span className="text-2xl font-bold text-white">
                      {completionRate}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Success Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Today's Challenge Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Calendar className="h-5 w-5 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Today's Challenge</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-600 to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <ChallengeCard
                {...todayChallenge}
                onStartChallenge={() =>
                  handleStartChallenge(todayChallenge.id, todayChallenge.title)
                }
              />
            </div>
            <div className="lg:col-span-2 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 flex items-center">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">
                  Ready to tackle today's challenge?
                </h3>
                <p className="text-slate-300">
                  Today's challenge focuses on fundamental algorithms. Perfect
                  for warming up your problem-solving skills and building a
                  strong foundation in computer science concepts.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm rounded-full border border-blue-500/30">
                    Array Manipulation
                  </span>
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-sm rounded-full border border-purple-500/30">
                    Hash Tables
                  </span>
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm rounded-full border border-green-500/30">
                    Time Complexity: O(n)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Past Challenges Section */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Trophy className="h-5 w-5 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Past Challenges</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-600 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {pastChallenges.map((challenge) => (
              <ChallengeCard
                key={challenge.id}
                {...challenge}
                onStartChallenge={() =>
                  handleStartChallenge(challenge.id, challenge.title)
                }
              />
            ))}
          </div>
        </div>

        {/* Footer Message */}
        <div className="text-center py-8">
          <p className="text-slate-400">
            Come back tomorrow for a new challenge! 🚀
          </p>
        </div>
      </div>
    </div>
  );
}
