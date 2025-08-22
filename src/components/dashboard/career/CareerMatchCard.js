import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Target,
  Sparkles,
  ExternalLink,
  TrendingUp,
  Star,
  Zap,
  Award,
  Eye,
  ArrowRight,
} from "lucide-react";

// Enhanced helper component for career matches
function MatchItem({
  rank,
  title,
  match,
  trending = false,
  salary,
  growth,
  onClick,
}) {
  const getRankStyle = (rank) => {
    switch (rank) {
      case 1:
        return {
          bg: "bg-gradient-to-br from-yellow-400 to-yellow-600",
          text: "text-black",
          shadow: "shadow-yellow-500/25",
          border: "border-yellow-500/50",
        };
      case 2:
        return {
          bg: "bg-gradient-to-br from-gray-300 to-gray-500",
          text: "text-black",
          shadow: "shadow-gray-500/25",
          border: "border-gray-500/50",
        };
      case 3:
        return {
          bg: "bg-gradient-to-br from-amber-600 to-amber-700",
          text: "text-white",
          shadow: "shadow-amber-600/25",
          border: "border-amber-600/50",
        };
      default:
        return {
          bg: "bg-gray-600",
          text: "text-white",
          shadow: "shadow-gray-600/25",
          border: "border-gray-600/50",
        };
    }
  };

  const getMatchColor = (match) => {
    const percentage = parseInt(match);
    if (percentage >= 90) return "text-green-400";
    if (percentage >= 80) return "text-yellow-400";
    if (percentage >= 70) return "text-orange-400";
    return "text-gray-400";
  };

  const rankStyle = getRankStyle(rank);

  return (
    <div
      className="group relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02]"
      onClick={onClick}
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />

      <div className="relative flex items-center justify-between p-5 rounded-xl bg-gray-700/30 hover:bg-gray-700/50 transition-all duration-300 border border-gray-700/50 hover:border-orange-500/30 group-hover:shadow-lg">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div
              className={`flex items-center justify-center h-10 w-10 rounded-full text-sm font-bold ${rankStyle.bg} ${rankStyle.text} shadow-lg`}
            >
              {rank}
            </div>
            {rank === 1 && (
              <Trophy className="absolute -top-1 -right-1 h-5 w-5 text-yellow-400 drop-shadow-sm" />
            )}
            {rank === 2 && (
              <Award className="absolute -top-1 -right-1 h-4 w-4 text-gray-400" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-white group-hover:text-orange-400 transition-colors truncate">
                {title}
              </h4>
              {trending && (
                <div className="flex items-center gap-1">
                  <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse" />
                  <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full border border-red-500/30">
                    Hot
                  </span>
                </div>
              )}
            </div>

            {/* Additional job info */}
            <div className="flex items-center gap-3 text-xs text-gray-400">
              {salary && (
                <span className="flex items-center gap-1">
                  <span>💰</span>
                  {salary}
                </span>
              )}
              {growth && (
                <span className="flex items-center gap-1 text-green-400">
                  <TrendingUp className="h-3 w-3" />+{growth}
                </span>
              )}
            </div>

            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              <Eye className="h-3 w-3" />
              Click to explore details
            </p>
          </div>
        </div>

        <div className="text-right flex flex-col items-end gap-1">
          <div className="flex items-center gap-1">
            <span
              className={`font-mono text-xl font-bold ${getMatchColor(match)}`}
            >
              {match}
            </span>
            <Star className="h-4 w-4 text-yellow-400" />
          </div>
          <p className="text-xs text-gray-500 font-medium">match score</p>
          <ArrowRight className="h-4 w-4 text-gray-500 group-hover:text-orange-400 group-hover:translate-x-1 transition-all duration-200" />
        </div>
      </div>
    </div>
  );
}

// Analysis factor component
function AnalysisFactor({ icon: Icon, label, color, description }) {
  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: "bg-blue-500/20",
        border: "border-blue-500/30",
        text: "text-blue-400",
        label: "text-blue-300",
      },
      green: {
        bg: "bg-green-500/20",
        border: "border-green-500/30",
        text: "text-green-400",
        label: "text-green-300",
      },
      purple: {
        bg: "bg-purple-500/20",
        border: "border-purple-500/30",
        text: "text-purple-400",
        label: "text-purple-300",
      },
      orange: {
        bg: "bg-orange-500/20",
        border: "border-orange-500/30",
        text: "text-orange-400",
        label: "text-orange-300",
      },
    };
    return colorMap[color] || colorMap.blue;
  };

  const colorClasses = getColorClasses(color);

  return (
    <div className="group flex items-center gap-2 p-2 rounded-lg hover:bg-gray-700/30 transition-colors duration-200">
      <div
        className={`p-1.5 rounded-md ${colorClasses.bg} border ${colorClasses.border} group-hover:scale-110 transition-transform duration-200`}
      >
        <Icon className={`h-3 w-3 ${colorClasses.text}`} />
      </div>
      <div className="flex-1 min-w-0">
        <span className={`text-xs ${colorClasses.label} font-medium`}>
          {label}
        </span>
        {description && (
          <p className="text-xs text-gray-500 truncate">{description}</p>
        )}
      </div>
    </div>
  );
}

export default function CareerMatchCard() {
  const careerMatches = [
    {
      rank: 1,
      title: "Frontend Developer",
      match: "92%",
      trending: true,
      salary: "₹4-8 LPA",
      growth: "23%",
    },
    {
      rank: 2,
      title: "Full Stack Developer",
      match: "85%",
      salary: "₹6-12 LPA",
      growth: "18%",
    },
    {
      rank: 3,
      title: "Mobile App Developer",
      match: "78%",
      salary: "₹5-10 LPA",
      growth: "15%",
    },
  ];

  const analysisFactors = [
    {
      icon: Target,
      label: "Personality",
      color: "blue",
      description: "INTJ - Analytical thinker",
    },
    {
      icon: Zap,
      label: "Skills",
      color: "green",
      description: "React, Node.js, Python",
    },
    {
      icon: Star,
      label: "Interests",
      color: "purple",
      description: "Web development, UI/UX",
    },
    {
      icon: TrendingUp,
      label: "Market Demand",
      color: "orange",
      description: "High growth sector",
    },
  ];

  const handleMatchClick = (match) => {
    // Handle match item click - could open modal, navigate to details page, etc.
    console.log(`Exploring career: ${match.title}`);
    // You could implement navigation, modal opening, etc. here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      <div className="max-w-2xl mx-auto">
        <Card className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm border border-gray-700/50 shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 overflow-hidden">
          {/* Animated background accent */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-purple-500/5 opacity-0 hover:opacity-100 transition-opacity duration-500" />

          <CardHeader className="pb-4 relative z-10">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-500/20 rounded-xl border border-orange-500/30">
                  <Target className="h-6 w-6 text-orange-400" />
                </div>
                <div>
                  <CardTitle className="text-white text-xl font-bold flex items-center gap-2">
                    Career Match
                    <Sparkles className="h-5 w-5 text-yellow-400 animate-pulse" />
                  </CardTitle>
                  <CardDescription className="text-gray-300 mt-1">
                    AI-powered role recommendations
                  </CardDescription>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm border border-green-500/30">
                  <span className="font-semibold">Active</span>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-6 relative z-10">
            {/* Enhanced Match Factors */}
            <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-semibold text-gray-200 flex items-center gap-2">
                  <Zap className="h-4 w-4 text-orange-400" />
                  Analysis Based On:
                </p>
                <span className="text-xs text-gray-400 bg-gray-800/50 px-2 py-1 rounded-full">
                  ML Powered
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {analysisFactors.map((factor, index) => (
                  <AnalysisFactor
                    key={index}
                    icon={factor.icon}
                    label={factor.label}
                    color={factor.color}
                    description={factor.description}
                  />
                ))}
              </div>
            </div>

            {/* Enhanced Top Matches */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-yellow-400" />
                  Your Top Matches
                </h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-400">Live matching</span>
                </div>
              </div>

              <div className="space-y-3">
                {careerMatches.map((match, index) => (
                  <MatchItem
                    key={index}
                    {...match}
                    onClick={() => handleMatchClick(match)}
                  />
                ))}
              </div>
            </div>

            {/* Match Statistics */}
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-4 border border-blue-500/20">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-blue-300 flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Match Insights
                </h4>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-400">85%</div>
                  <div className="text-xs text-gray-400">Avg. Match Score</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-400">12</div>
                  <div className="text-xs text-gray-400">Total Matches</div>
                </div>
              </div>

              <div className="mt-3 p-2 bg-green-500/10 rounded-lg border border-green-500/20">
                <p className="text-xs text-green-400 text-center font-medium">
                  ✓ Strong alignment with market demands
                </p>
              </div>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="space-y-3 pt-2">
              <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-red-500 hover:to-orange-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group text-base py-3">
                <span>Explore All Matches</span>
                <div className="flex items-center gap-1 ml-2">
                  <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  <span className="text-xs opacity-70">(47 total)</span>
                </div>
              </Button>

              <Button
                variant="outline"
                className="w-full border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500 font-medium"
              >
                <Target className="h-4 w-4 mr-2" />
                Refine Preferences
              </Button>
            </div>

            {/* Quick tip */}
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-yellow-300 font-medium">Pro Tip</p>
                  <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                    Complete your skills assessment to unlock 15+ additional
                    matches with higher accuracy.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
