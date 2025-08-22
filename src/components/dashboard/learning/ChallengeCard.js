import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import { Zap, Clock, CheckCircle, Target, Play } from "lucide-react";
import { cn } from "../../../lib/utils";

export default function ChallengeCard({
  title,
  category,
  difficulty,
  time,
  isCompleted = false,
  onStartChallenge,
}) {
  const difficultyStyles = {
    Easy: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    Medium: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    Hard: "bg-rose-500/10 text-rose-400 border-rose-500/30",
  };

  const categoryColors = {
    Algorithms: "text-blue-400 bg-blue-500/10",
    Frontend: "text-purple-400 bg-purple-500/10",
    "Data Structures": "text-cyan-400 bg-cyan-500/10",
    Databases: "text-green-400 bg-green-500/10",
    default: "text-slate-400 bg-slate-500/10",
  };

  const getCategoryStyle = (category) => {
    return categoryColors[category] || categoryColors.default;
  };

  return (
    <Card
      className={cn(
        `group relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/10
         bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border`,
        isCompleted
          ? "border-emerald-500/30 bg-gradient-to-br from-emerald-900/10 via-slate-800/60 to-slate-900/60"
          : "border-slate-700/50 hover:border-slate-600/50"
      )}
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-blue-500/[0.02] pointer-events-none" />

      {/* Completion indicator */}
      {isCompleted && (
        <div className="absolute top-3 right-3 z-10">
          <div className="bg-emerald-500/20 backdrop-blur-sm p-1.5 rounded-full border border-emerald-500/30">
            <CheckCircle className="h-4 w-4 text-emerald-400" />
          </div>
        </div>
      )}

      {/* Glow effect on hover for uncompleted challenges */}
      {!isCompleted && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-lg" />
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="flex justify-between items-start gap-3">
          <div className="space-y-2 flex-1 min-w-0">
            <div
              className={cn(
                "inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full border",
                getCategoryStyle(category)
              )}
            >
              {category}
            </div>
            <CardTitle className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors duration-200 line-clamp-2">
              {title}
            </CardTitle>
          </div>
          <span
            className={cn(
              "flex-shrink-0 px-3 py-1.5 text-xs font-semibold rounded-full border backdrop-blur-sm",
              difficultyStyles[difficulty]
            )}
          >
            {difficulty}
          </span>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1.5 text-amber-400">
            <Zap className="h-4 w-4" />
            <span className="text-slate-300">Daily Challenge</span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-400">
            <Clock className="h-4 w-4" />
            <span className="text-slate-300 font-medium">
              {time} min{time !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        {isCompleted ? (
          <Button
            variant="outline"
            className="w-full border-emerald-500/30 text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10 hover:border-emerald-400/50 transition-all duration-200"
            disabled
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Completed
          </Button>
        ) : (
          <Button
            className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold shadow-lg hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-200 transform active:scale-[0.98]"
            onClick={() => onStartChallenge && onStartChallenge()}
          >
            <Target className="h-4 w-4 mr-2" />
            Start Challenge
          </Button>
        )}
      </CardFooter>

      {/* Progress indicator for completed challenges */}
      {isCompleted && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-green-400 opacity-50" />
      )}
    </Card>
  );
}
