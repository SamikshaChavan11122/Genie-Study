import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import {
  ArrowRight,
  Clock,
  CheckCircle,
  Play,
  BookOpen,
  Target,
  TrendingUp,
} from "lucide-react";

export default function InterviewTopicCard({
  title,
  questionCount,
  icon: Icon,
  difficulty = "Medium",
  category = "General",
  completedCount = 0,
  avgTime = "5 min",
  description,
  onStartPractice,
}) {
  const getDifficultyConfig = (difficulty) => {
    const configs = {
      Easy: {
        color: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
        borderColor: "border-emerald-500/30",
      },
      Medium: {
        color: "text-amber-400",
        bgColor: "bg-amber-500/10",
        borderColor: "border-amber-500/30",
      },
      Hard: {
        color: "text-rose-400",
        bgColor: "bg-rose-500/10",
        borderColor: "border-rose-500/30",
      },
    };
    return configs[difficulty] || configs.Medium;
  };

  const getCategoryColor = (category) => {
    const colors = {
      "Soft Skills": "text-blue-400 bg-blue-500/10",
      Frontend: "text-purple-400 bg-purple-500/10",
      Algorithms: "text-cyan-400 bg-cyan-500/10",
      Architecture: "text-orange-400 bg-orange-500/10",
      Programming: "text-green-400 bg-green-500/10",
      Backend: "text-yellow-400 bg-yellow-500/10",
      default: "text-slate-400 bg-slate-500/10",
    };
    return colors[category] || colors.default;
  };

  const difficultyConfig = getDifficultyConfig(difficulty);
  const categoryStyle = getCategoryColor(category);
  const completionRate = Math.round((completedCount / questionCount) * 100);

  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 hover:scale-[1.02]">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-orange-500/[0.02] pointer-events-none" />

      {/* Category badge */}
      <div className="absolute top-4 right-4">
        <span
          className={`px-2.5 py-1 text-xs font-medium rounded-full border ${categoryStyle}`}
        >
          {category}
        </span>
      </div>

      <CardHeader className="pb-4">
        <div className="space-y-3">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="bg-slate-700/50 p-3 rounded-xl backdrop-blur-sm border border-slate-600/50 group-hover:border-orange-500/50 transition-all duration-300">
                <Icon className="h-6 w-6 text-orange-400 group-hover:text-orange-300 transition-colors" />
              </div>
              {completedCount > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                  <CheckCircle className="h-3 w-3 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors duration-200 line-clamp-2">
                {title}
              </CardTitle>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className={`px-2 py-0.5 text-xs font-medium rounded-full border ${difficultyConfig.bgColor} ${difficultyConfig.color} ${difficultyConfig.borderColor}`}
                >
                  {difficulty}
                </span>
              </div>
            </div>
          </div>

          {description && (
            <p className="text-sm text-slate-400 line-clamp-2">{description}</p>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1">
              <BookOpen className="h-3 w-3 text-blue-400" />
              <span className="text-xl font-bold text-white">
                {questionCount}
              </span>
            </div>
            <p className="text-xs text-slate-400">Questions</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1">
              <Clock className="h-3 w-3 text-amber-400" />
              <span className="text-xl font-bold text-white">{avgTime}</span>
            </div>
            <p className="text-xs text-slate-400">Avg Time</p>
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-center gap-1">
              <Target className="h-3 w-3 text-green-400" />
              <span className="text-xl font-bold text-white">
                {completedCount}
              </span>
            </div>
            <p className="text-xs text-slate-400">Completed</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Progress</span>
            <span className="text-slate-300 font-medium">
              {completionRate}%
            </span>
          </div>
          <div className="w-full bg-slate-700/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-orange-500 to-amber-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        {/* Action Button */}
        <Button
          onClick={() => onStartPractice && onStartPractice()}
          className="w-full group/button bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold shadow-lg hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-200 transform active:scale-[0.98]"
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <Play className="h-4 w-4" />
              <span>Start Practice</span>
            </div>
            <ArrowRight className="h-4 w-4 group-hover/button:translate-x-1 transition-transform" />
          </div>
        </Button>

        {/* Additional Info */}
        {completedCount > 0 && (
          <div className="flex items-center gap-2 text-xs text-green-400 bg-green-500/10 p-2 rounded-lg border border-green-500/30">
            <TrendingUp className="h-3 w-3" />
            <span>Great progress! Keep practicing to master this topic.</span>
          </div>
        )}
      </CardContent>

      {/* Bottom progress indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
    </Card>
  );
}
