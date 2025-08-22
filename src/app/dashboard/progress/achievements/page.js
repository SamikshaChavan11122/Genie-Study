"use client";

import { useState } from "react";
import AchievementCard from "../../../../components/dashboard/progress/AchievementCard";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import {
  Trophy,
  Flame,
  Star,
  Target,
  MessageSquare,
  Link as LinkIcon,
  Award,
  Search,
  Filter,
  Calendar,
  TrendingUp,
  Medal,
  Crown,
  Zap,
} from "lucide-react";

// Enhanced sample data for achievements
const achievements = [
  {
    id: 1,
    title: "Python Pro",
    description:
      "Master the fundamentals of Python programming and complete advanced projects.",
    date: "Mar 15, 2024",
    icon: Trophy,
    color: "gold",
    category: "Skills",
    rarity: "Legendary",
    points: 500,
    unlocked: true,
    progress: 100,
  },
  {
    id: 2,
    title: "45-Day Streak",
    description:
      "Maintain consistent learning by logging in for 45 consecutive days.",
    date: "Apr 02, 2024",
    icon: Flame,
    color: "gold",
    category: "Consistency",
    rarity: "Epic",
    points: 450,
    unlocked: true,
    progress: 100,
  },
  {
    id: 3,
    title: "First Course",
    description:
      "Successfully complete your first comprehensive learning module.",
    date: "Feb 20, 2024",
    icon: Star,
    color: "silver",
    category: "Learning",
    rarity: "Rare",
    points: 200,
    unlocked: true,
    progress: 100,
  },
  {
    id: 4,
    title: "Goal Setter",
    description: "Define and commit to your primary career development goal.",
    date: "Jan 30, 2024",
    icon: Target,
    color: "silver",
    category: "Planning",
    rarity: "Rare",
    points: 150,
    unlocked: true,
    progress: 100,
  },
  {
    id: 5,
    title: "Community Helper",
    description:
      "Contribute to the community by answering a question in the forums.",
    date: "Mar 25, 2024",
    icon: MessageSquare,
    color: "bronze",
    category: "Community",
    rarity: "Common",
    points: 100,
    unlocked: true,
    progress: 100,
  },
  {
    id: 6,
    title: "Networker",
    description:
      "Expand your professional network by making your first connection.",
    date: "Feb 28, 2024",
    icon: LinkIcon,
    color: "bronze",
    category: "Networking",
    rarity: "Common",
    points: 75,
    unlocked: true,
    progress: 100,
  },
  {
    id: 7,
    title: "Code Master",
    description:
      "Complete 100 coding challenges across different programming languages.",
    date: null,
    icon: Crown,
    color: "gold",
    category: "Skills",
    rarity: "Legendary",
    points: 1000,
    unlocked: false,
    progress: 67,
  },
  {
    id: 8,
    title: "Lightning Learner",
    description: "Complete 5 courses in a single month.",
    date: null,
    icon: Zap,
    color: "silver",
    category: "Learning",
    rarity: "Epic",
    points: 300,
    unlocked: false,
    progress: 40,
  },
];

const categories = [
  "All",
  "Skills",
  "Learning",
  "Community",
  "Networking",
  "Planning",
  "Consistency",
];
const rarityColors = {
  Common: "from-gray-400 to-gray-600",
  Rare: "from-blue-400 to-blue-600",
  Epic: "from-purple-400 to-purple-600",
  Legendary: "from-yellow-400 to-orange-500",
};

export default function AchievementsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showUnlocked, setShowUnlocked] = useState("all"); // all, unlocked, locked

  // Calculate stats
  const unlockedAchievements = achievements.filter((a) => a.unlocked);
  const totalPoints = unlockedAchievements.reduce(
    (sum, a) => sum + a.points,
    0
  );
  const completionRate = Math.round(
    (unlockedAchievements.length / achievements.length) * 100
  );

  // Filter achievements
  const filteredAchievements = achievements.filter((achievement) => {
    const matchesSearch =
      achievement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      achievement.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || achievement.category === selectedCategory;
    const matchesUnlocked =
      showUnlocked === "all" ||
      (showUnlocked === "unlocked" && achievement.unlocked) ||
      (showUnlocked === "locked" && !achievement.unlocked);
    return matchesSearch && matchesCategory && matchesUnlocked;
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg">
                <Trophy className="h-6 w-6 text-black" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                Achievements
              </h1>
            </div>
            <p className="text-gray-400 text-lg">
              Your collection of badges, milestones, and accomplishments
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="border-gray-600 hover:bg-gray-800 text-gray-300"
            >
              <Award className="h-4 w-4 mr-2" />
              Achievement Guide
            </Button>
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-yellow-600/20 to-orange-800/20 border border-yellow-500/30 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-500/20 rounded-lg">
                <Medal className="h-5 w-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-400">
                  {unlockedAchievements.length}/{achievements.length}
                </p>
                <p className="text-sm text-gray-400">Achievements Unlocked</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 border border-purple-500/30 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <Star className="h-5 w-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-400">
                  {totalPoints.toLocaleString()}
                </p>
                <p className="text-sm text-gray-400">Total Points Earned</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-600/20 to-green-800/20 border border-green-500/30 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/20 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-400">
                  {completionRate}%
                </p>
                <p className="text-sm text-gray-400">Completion Rate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search achievements..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-700 border-gray-600 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-400">Category:</span>
                <div className="flex gap-1">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1 text-xs rounded-full transition-all ${
                        selectedCategory === category
                          ? "bg-yellow-500 text-black"
                          : "bg-gray-700 hover:bg-gray-600 text-gray-300"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">Show:</span>
                <div className="flex gap-1">
                  {[
                    { key: "all", label: "All" },
                    { key: "unlocked", label: "Unlocked" },
                    { key: "locked", label: "Locked" },
                  ].map((option) => (
                    <button
                      key={option.key}
                      onClick={() => setShowUnlocked(option.key)}
                      className={`px-3 py-1 text-xs rounded-full transition-all ${
                        showUnlocked === option.key
                          ? "bg-yellow-500 text-black"
                          : "bg-gray-700 hover:bg-gray-600 text-gray-300"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAchievements.length > 0 ? (
          filteredAchievements.map((achievement) => (
            <AchievementCard key={achievement.id} {...achievement} />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
              <Trophy className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-300 mb-2">
                No achievements found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search terms or filters
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
