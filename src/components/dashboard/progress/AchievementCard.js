import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Progress } from "../../ui/progress";
import { Calendar, Star, Lock, Sparkles, Clock, Award } from "lucide-react";

export default function AchievementCard({
  id,
  title,
  description,
  date,
  icon: Icon,
  color,
  category,
  rarity,
  points,
  unlocked,
  progress,
}) {
  const [isHovered, setIsHovered] = useState(false);

  // Color mappings for different achievement types
  const colorSchemes = {
    gold: {
      gradient: "from-yellow-400 via-yellow-500 to-orange-500",
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/30",
      text: "text-yellow-400",
      shadow: "shadow-yellow-500/20",
    },
    silver: {
      gradient: "from-gray-300 via-gray-400 to-gray-500",
      bg: "bg-gray-400/10",
      border: "border-gray-400/30",
      text: "text-gray-300",
      shadow: "shadow-gray-400/20",
    },
    bronze: {
      gradient: "from-orange-400 via-orange-500 to-orange-600",
      bg: "bg-orange-500/10",
      border: "border-orange-500/30",
      text: "text-orange-400",
      shadow: "shadow-orange-500/20",
    },
  };

  const rarityColors = {
    Common: "from-gray-400 to-gray-600",
    Rare: "from-blue-400 to-blue-600",
    Epic: "from-purple-400 to-purple-600",
    Legendary: "from-yellow-400 to-orange-500",
  };

  const scheme = colorSchemes[color] || colorSchemes.silver;

  return (
    <Card
      className={`relative transition-all duration-500 cursor-pointer group ${
        unlocked
          ? `bg-gradient-to-br from-gray-800 to-gray-850 border ${scheme.border} hover:border-opacity-60 hover:${scheme.shadow} hover:shadow-lg transform hover:-translate-y-1`
          : "bg-gray-800/50 border-gray-700/50 opacity-60"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Rarity Glow Effect */}
      {unlocked && (
        <div
          className={`absolute inset-0 bg-gradient-to-r ${rarityColors[rarity]} opacity-0 group-hover:opacity-5 rounded-lg transition-all duration-500`}
        />
      )}

      {/* Lock Overlay for Locked Achievements */}
      {!unlocked && (
        <div className="absolute top-4 right-4 z-10">
          <div className="p-1.5 bg-gray-700 rounded-full">
            <Lock className="h-4 w-4 text-gray-400" />
          </div>
        </div>
      )}

      <CardHeader className="text-center pb-2">
        {/* Achievement Icon */}
        <div className="flex justify-center mb-4">
          <div
            className={`relative p-6 rounded-full transition-all duration-500 ${
              unlocked
                ? `${scheme.bg} border-2 ${scheme.border} group-hover:scale-110 group-hover:${scheme.shadow} group-hover:shadow-2xl`
                : "bg-gray-700/30 border-2 border-gray-600/30"
            }`}
          >
            {/* Sparkle Effect for Unlocked Achievements */}
            {unlocked && isHovered && (
              <>
                <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-yellow-300 animate-pulse" />
                <Sparkles className="absolute -bottom-1 -left-1 h-3 w-3 text-yellow-300 animate-pulse delay-300" />
              </>
            )}

            <Icon
              className={`h-8 w-8 transition-all duration-300 ${
                unlocked
                  ? `${scheme.text} group-hover:scale-110`
                  : "text-gray-500"
              }`}
            />
          </div>
        </div>

        {/* Title and Rarity Badge */}
        <div className="space-y-2">
          <CardTitle
            className={`text-lg font-bold transition-colors duration-300 ${
              unlocked
                ? `text-white group-hover:${scheme.text}`
                : "text-gray-400"
            }`}
          >
            {title}
          </CardTitle>

          <div className="flex justify-center">
            <span
              className={`px-2 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${rarityColors[rarity]} text-white`}
            >
              {rarity}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="text-center space-y-4">
        {/* Description */}
        <p
          className={`text-sm leading-relaxed ${
            unlocked ? "text-gray-300" : "text-gray-500"
          }`}
        >
          {description}
        </p>

        {/* Category and Points */}
        <div className="flex justify-between items-center text-xs">
          <span
            className={`px-2 py-1 rounded-full ${
              unlocked
                ? "bg-gray-700 text-gray-300"
                : "bg-gray-800 text-gray-500"
            }`}
          >
            {category}
          </span>
          <div className="flex items-center gap-1">
            <Star
              className={`h-3 w-3 ${
                unlocked ? "text-yellow-400" : "text-gray-500"
              }`}
            />
            <span
              className={
                unlocked ? "text-yellow-400 font-medium" : "text-gray-500"
              }
            >
              {points}
            </span>
          </div>
        </div>

        {/* Progress Bar for Locked Achievements */}
        {!unlocked && progress < 100 && (
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs text-gray-400">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Date Earned */}
        {unlocked && date && (
          <div className="pt-2 border-t border-gray-700/50">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
              <Calendar className="h-3 w-3" />
              <span>Earned {date}</span>
            </div>
          </div>
        )}

        {/* Coming Soon for Locked */}
        {!unlocked && (
          <div className="pt-2 border-t border-gray-700/50">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <Clock className="h-3 w-3" />
              <span>Keep learning to unlock!</span>
            </div>
          </div>
        )}

        {/* Special Effects for Legendary Achievements */}
        {unlocked && rarity === "Legendary" && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 via-orange-500/5 to-red-500/5 rounded-lg animate-pulse" />
          </div>
        )}
      </CardContent>

      {/* Hover Shine Effect */}
      {unlocked && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out rounded-lg" />
      )}
    </Card>
  );
}
