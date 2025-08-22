import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Progress } from "../../ui/progress";
import { Button } from "../../ui/button";
import {
  Trophy,
  Clock,
  Flame,
  Target,
  TrendingUp,
  Play,
  MoreHorizontal,
  Calendar,
  Timer,
} from "lucide-react";

export default function SkillProgressCard({
  id,
  skill,
  level,
  progress,
  icon: Icon,
  category,
  timeSpent,
  lastPracticed,
  streak,
  nextMilestone,
  color,
}) {
  const [isHovered, setIsHovered] = useState(false);

  // Get level color and badge
  const getLevelInfo = (level) => {
    switch (level) {
      case "Beginner":
        return {
          color: "text-blue-400",
          bgColor: "bg-blue-400/20",
          borderColor: "border-blue-400/30",
        };
      case "Intermediate":
        return {
          color: "text-yellow-400",
          bgColor: "bg-yellow-400/20",
          borderColor: "border-yellow-400/30",
        };
      case "Advanced":
        return {
          color: "text-green-400",
          bgColor: "bg-green-400/20",
          borderColor: "border-green-400/30",
        };
      default:
        return {
          color: "text-gray-400",
          bgColor: "bg-gray-400/20",
          borderColor: "border-gray-400/30",
        };
    }
  };

  const levelInfo = getLevelInfo(level);

  // Get progress color based on percentage
  const getProgressColor = (progress) => {
    if (progress >= 80) return "from-green-500 to-emerald-600";
    if (progress >= 60) return "from-yellow-500 to-orange-500";
    if (progress >= 40) return "from-blue-500 to-cyan-500";
    return "from-gray-500 to-gray-600";
  };

  return (
    <Card
      className="bg-gradient-to-br from-gray-800 to-gray-850 border border-gray-700 hover:border-[#FF9933]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#FF9933]/10 group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="p-3 rounded-xl transition-all duration-300 group-hover:scale-110"
              style={{
                backgroundColor: `${color}20`,
                border: `2px solid ${color}30`,
              }}
            >
              <Icon
                className="h-6 w-6 transition-all duration-300"
                style={{ color: isHovered ? "#FF9933" : color }}
              />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold text-white group-hover:text-[#FF9933] transition-colors">
                {skill}
              </CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={`px-2 py-0.5 text-xs font-medium rounded-full ${levelInfo.bgColor} ${levelInfo.color} ${levelInfo.borderColor} border`}
                >
                  {level}
                </span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-400">{category}</span>
              </div>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-700 rounded-full h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-all"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress Section */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-300">
              Proficiency
            </span>
            <div className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-[#FF9933]" />
              <span className="text-sm font-bold text-[#FF9933]">
                {progress}%
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full bg-gradient-to-r ${getProgressColor(
                  progress
                )} transition-all duration-500 ease-out rounded-full`}
                style={{ width: `${progress}%` }}
              >
                <div className="h-full bg-white/20 rounded-full"></div>
              </div>
            </div>
            {isHovered && (
              <div className="absolute top-3 right-0 text-xs text-gray-400">
                Next: {nextMilestone}
              </div>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="bg-gray-700/30 rounded-lg p-2 border border-gray-600/50">
            <div className="flex items-center gap-1.5 text-gray-400 mb-1">
              <Timer className="h-3 w-3" />
              <span>Time Spent</span>
            </div>
            <span className="font-semibold text-white">{timeSpent}</span>
          </div>

          <div className="bg-gray-700/30 rounded-lg p-2 border border-gray-600/50">
            <div className="flex items-center gap-1.5 text-gray-400 mb-1">
              <Flame className="h-3 w-3" />
              <span>Streak</span>
            </div>
            <span className="font-semibold text-orange-400">{streak} days</span>
          </div>

          <div className="col-span-2 bg-gray-700/30 rounded-lg p-2 border border-gray-600/50">
            <div className="flex items-center gap-1.5 text-gray-400 mb-1">
              <Calendar className="h-3 w-3" />
              <span>Last Practiced</span>
            </div>
            <span className="font-semibold text-white">{lastPracticed}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button
            className="flex-1 bg-gradient-to-r from-[#FF9933] to-[#FFB866] hover:from-[#FFB866] hover:to-[#FF9933] text-black font-medium transition-all transform hover:scale-105"
            size="sm"
          >
            <Play className="h-3 w-3 mr-1.5" />
            Practice Now
          </Button>

          <Button
            variant="outline"
            size="sm"
            className="border-gray-600 hover:border-[#FF9933] hover:bg-[#FF9933]/10 hover:text-[#FF9933] text-gray-300 transition-all"
          >
            <Trophy className="h-3 w-3 mr-1.5" />
            Test
          </Button>
        </div>

        {/* Progress Indicator Dots */}
        <div className="flex justify-center gap-1 pt-2">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                i < Math.floor(progress / 20) ? "bg-[#FF9933]" : "bg-gray-600"
              }`}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
