"use client";

import React, { useState } from "react";
import CounselingTopicCard from "../../../../components/dashboard/ai/CounselingTopicCard";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import { Bot, Compass, ShieldCheck, TrendingUp, Sparkles } from "lucide-react";

// Counseling topics configuration
const counselingTopics = [
  {
    id: "career-exploration",
    title: "Career Exploration",
    description:
      "Discover roles that match your personality, skills, and interests through personalized assessments.",
    icon: Compass,
    color: "blue",
    estimatedTime: "15-20 min",
  },
  {
    id: "overcoming-challenges",
    title: "Overcoming Challenges",
    description:
      "Get personalized advice on dealing with interview anxiety, skill gaps, and workplace obstacles.",
    icon: ShieldCheck,
    color: "green",
    estimatedTime: "10-15 min",
  },
  {
    id: "long-term-growth",
    title: "Long-Term Growth",
    description:
      "Plan your strategic career path from junior to senior roles with actionable milestones.",
    icon: TrendingUp,
    color: "purple",
    estimatedTime: "20-25 min",
  },
];

/**
 * CareerCounselingPage Component
 * Provides AI-powered career counseling sessions and topic-specific guidance
 */
export default function CareerCounselingPage() {
  const [isStartingSession, setIsStartingSession] = useState(false);

  const handleStartGeneralSession = async () => {
    setIsStartingSession(true);
    // Simulate session initialization
    setTimeout(() => {
      setIsStartingSession(false);
      // Navigate to counseling session or show session UI
      console.log("Starting general counseling session...");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-950 p-6">
      {/* Page Header */}
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-gradient-to-br from-[#FF9933]/20 to-[#FFB866]/20 rounded-xl border border-[#FF9933]/30">
            <Bot className="h-8 w-8 text-[#FF9933]" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white tracking-tight">
              Career Counseling
            </h1>
            <p className="text-gray-400 text-lg mt-2 max-w-2xl">
              Engage in structured sessions with your AI career coach to unlock
              your potential and accelerate your growth.
            </p>
          </div>
        </div>
      </header>

      {/* Main CTA Card */}
      <Card className="mb-10 bg-gradient-to-br from-gray-800 via-gray-800 to-gray-900 border-gray-700/50 shadow-2xl hover:shadow-3xl transition-all duration-300 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-[#FF9933]/5"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF9933]/10 rounded-full blur-3xl"></div>

        <CardHeader className="relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600/30 to-blue-400/20 p-5 rounded-2xl border border-blue-500/30 shadow-lg">
                <Bot className="h-10 w-10 text-blue-300" />
              </div>
              <div className="absolute -top-1 -right-1">
                <Sparkles className="h-5 w-5 text-[#FF9933] animate-pulse" />
              </div>
            </div>

            <div className="flex-grow">
              <CardTitle className="text-3xl font-bold text-white mb-2">
                Start a Guided Session
              </CardTitle>
              <CardDescription className="text-gray-300 text-base leading-relaxed">
                Talk to your AI coach about your goals, challenges, and career
                path. Get personalized insights and actionable recommendations.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative pt-2">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Button
              onClick={handleStartGeneralSession}
              disabled={isStartingSession}
              className="bg-gradient-to-r from-[#FF9933] to-[#FFB866] hover:from-[#FFB866] hover:to-[#FF9933] text-black font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isStartingSession ? (
                <>
                  <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin mr-2"></div>
                  Initializing...
                </>
              ) : (
                "Begin General Counseling Session"
              )}
            </Button>

            <div className="text-sm text-gray-400 flex items-center gap-2 mt-2 sm:mt-0">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              AI Coach available 24/7
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Specific Topics Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-semibold text-white">
            Or, choose a specific topic
          </h2>
          <div className="h-px bg-gradient-to-r from-gray-700 to-transparent flex-grow"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {counselingTopics.map((topic) => (
            <CounselingTopicCard
              key={topic.id}
              id={topic.id}
              title={topic.title}
              description={topic.description}
              icon={topic.icon}
              color={topic.color}
              estimatedTime={topic.estimatedTime}
            />
          ))}
        </div>
      </section>

      {/* Footer Stats */}
      <footer className="mt-16 pt-8 border-t border-gray-800/50">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="space-y-2">
            <div className="text-2xl font-bold text-[#FF9933]">10K+</div>
            <div className="text-sm text-gray-400">Sessions Completed</div>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-blue-400">95%</div>
            <div className="text-sm text-gray-400">Success Rate</div>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-green-400">24/7</div>
            <div className="text-sm text-gray-400">AI Availability</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
