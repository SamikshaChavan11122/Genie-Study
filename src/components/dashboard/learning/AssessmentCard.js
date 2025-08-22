import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import { Clock, HelpCircle, Users, Lock, PlayCircle, Star } from "lucide-react";
import { cn } from "../../../lib/utils";

export default function AssessmentCard({
  title,
  description,
  questionCount,
  timeLimit,
  icon: Icon,
  difficulty = "Intermediate",
  category = "General",
  completionRate = 0,
  status = "available",
}) {
  const difficultyConfig = {
    Beginner: {
      color: "text-emerald-400",
      bg: "bg-emerald-400/20",
      border: "border-emerald-400/30",
    },
    Intermediate: {
      color: "text-blue-400",
      bg: "bg-blue-400/20",
      border: "border-blue-400/30",
    },
    Advanced: {
      color: "text-orange-400",
      bg: "bg-orange-400/20",
      border: "border-orange-400/30",
    },
    Expert: {
      color: "text-red-400",
      bg: "bg-red-400/20",
      border: "border-red-400/30",
    },
  };

  const config = difficultyConfig[difficulty];
  const isLocked = status === "locked";

  return (
    <Card
      className={cn(
        "group relative overflow-hidden bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 hover:shadow-2xl hover:shadow-slate-900/50 backdrop-blur-sm",
        isLocked && "opacity-75"
      )}
    >
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-700/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Lock overlay */}
      {isLocked && (
        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm z-10 flex items-center justify-center">
          <div className="text-center">
            <Lock className="h-12 w-12 text-slate-500 mx-auto mb-3" />
            <p className="text-slate-400 text-sm font-medium">
              Complete previous assessments to unlock
            </p>
          </div>
        </div>
      )}

      <CardHeader className="relative z-20">
        <div className="flex items-start gap-4 mb-4">
          <div
            className={cn(
              "p-4 rounded-xl transition-all duration-300 group-hover:scale-110",
              config.bg,
              config.border,
              "border"
            )}
          >
            <Icon className={cn("h-7 w-7", config.color)} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <CardTitle className="text-xl text-white group-hover:text-white/90 transition-colors">
                {title}
              </CardTitle>
              {!isLocked && (
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-slate-400">
                    {completionRate}%
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3 mb-3">
              <span
                className={cn(
                  "px-3 py-1 text-xs font-semibold rounded-full",
                  config.bg,
                  config.color,
                  config.border,
                  "border"
                )}
              >
                {difficulty}
              </span>
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-600/30 text-slate-300 border border-slate-600/50">
                {category}
              </span>
            </div>
            <CardDescription className="text-slate-400 leading-relaxed line-clamp-2">
              {description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-20 space-y-4">
        {/* Assessment Details */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <HelpCircle className="h-4 w-4 text-blue-400" />
            <span>
              {questionCount} {questionCount === 1 ? "Challenge" : "Questions"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Clock className="h-4 w-4 text-orange-400" />
            <span>{timeLimit} Minutes</span>
          </div>
        </div>

        {/* Completion Rate Bar */}
        {!isLocked && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Success Rate</span>
              <span className="text-slate-400">{completionRate}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-1000 ease-out",
                  config.color.replace("text-", "bg-")
                )}
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        )}

        {/* Participants info */}
        {!isLocked && (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Users className="h-3 w-3" />
            <span>1,234 developers completed</span>
          </div>
        )}
      </CardContent>

      <CardFooter className="relative z-20">
        <Button
          className={cn(
            "w-full font-semibold transition-all duration-200",
            isLocked
              ? "bg-slate-700/50 text-slate-400 cursor-not-allowed hover:bg-slate-700/50"
              : "bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 group-hover:scale-[1.02]"
          )}
          disabled={isLocked}
        >
          {!isLocked && <PlayCircle className="h-4 w-4 mr-2" />}
          {isLocked ? "Locked" : "Start Assessment"}
        </Button>
      </CardFooter>
    </Card>
  );
}
