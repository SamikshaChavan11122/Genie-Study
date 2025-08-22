import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import {
  TrendingUp,
  Building,
  Wallet,
  Code,
  BarChart3,
  Users,
  Briefcase,
  ArrowUpRight,
  ExternalLink,
  Zap,
  Star,
  Award,
  Target,
  AlertCircle,
  CheckCircle2,
  Clock,
} from "lucide-react";

// Enhanced insight item component
function InsightItem({
  icon: Icon,
  label,
  value,
  trend,
  color = "orange",
  isPositive = true,
  description,
}) {
  const colorMap = {
    orange: {
      bg: "bg-orange-500/20",
      border: "border-orange-500/30",
      text: "text-orange-400",
      hover: "hover:bg-orange-500/30",
    },
    green: {
      bg: "bg-green-500/20",
      border: "border-green-500/30",
      text: "text-green-400",
      hover: "hover:bg-green-500/30",
    },
    blue: {
      bg: "bg-blue-500/20",
      border: "border-blue-500/30",
      text: "text-blue-400",
      hover: "hover:bg-blue-500/30",
    },
    purple: {
      bg: "bg-purple-500/20",
      border: "border-purple-500/30",
      text: "text-purple-400",
      hover: "hover:bg-purple-500/30",
    },
  };

  const colors = colorMap[color];

  return (
    <div
      className={`group relative overflow-hidden p-5 rounded-xl bg-gray-800/50 hover:bg-gray-700/50 transition-all duration-300 border border-gray-700/50 hover:border-gray-600/70 cursor-pointer hover:scale-[1.02]`}
    >
      {/* Background glow effect */}
      <div
        className={`absolute inset-0 ${colors.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl`}
      />

      <div className="relative z-10 flex items-start gap-4">
        <div
          className={`flex-shrink-0 p-3 rounded-xl ${colors.bg} ${colors.border} border group-hover:scale-110 transition-transform duration-200`}
        >
          <Icon className={`h-6 w-6 ${colors.text}`} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-gray-200 group-hover:text-white transition-colors">
              {label}
            </h4>
            {trend && (
              <div
                className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                  isPositive
                    ? "bg-green-500/20 text-green-400 border border-green-500/30"
                    : "bg-red-500/20 text-red-400 border border-red-500/30"
                }`}
              >
                <ArrowUpRight
                  className={`h-3 w-3 ${isPositive ? "" : "rotate-90"}`}
                />
                {trend}
              </div>
            )}
          </div>

          <p className="text-gray-300 mb-1 leading-relaxed">{value}</p>

          {description && (
            <p className="text-xs text-gray-500 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// Enhanced skill demand component
function SkillDemand({
  skill,
  percentage,
  isHot = false,
  growth,
  difficulty = "Medium",
}) {
  const getBarColor = () => {
    if (percentage >= 90) return "from-red-500 to-red-600";
    if (percentage >= 70) return "from-orange-500 to-orange-600";
    if (percentage >= 50) return "from-yellow-500 to-yellow-600";
    return "from-green-500 to-green-600";
  };

  const getDifficultyColor = () => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "text-green-400 bg-green-500/20";
      case "hard":
        return "text-red-400 bg-red-500/20";
      default:
        return "text-yellow-400 bg-yellow-500/20";
    }
  };

  return (
    <div className="group p-4 rounded-lg bg-gray-700/30 hover:bg-gray-700/50 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 hover:scale-[1.01]">
      <div className="flex items-center justify-between gap-4 mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-gray-200 group-hover:text-white transition-colors">
              {skill}
            </span>
            {isHot && (
              <div className="flex items-center gap-1">
                <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full border border-red-500/30 font-medium">
                  🔥 Trending
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 text-right">
          <div className="text-lg font-bold text-gray-200">{percentage}%</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="w-full bg-gray-600 rounded-full h-3 overflow-hidden">
          <div
            className={`h-3 bg-gradient-to-r ${getBarColor()} transition-all duration-1000 ease-out rounded-full relative`}
            style={{ width: `${percentage}%` }}
          >
            {/* Animated shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
          </div>
        </div>
      </div>

      {/* Additional info */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <span className={`px-2 py-1 rounded-full ${getDifficultyColor()}`}>
            {difficulty}
          </span>
          {growth && (
            <span className="text-green-400 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />+{growth} this year
            </span>
          )}
        </div>
        <span className="text-gray-500">Demand Level</span>
      </div>
    </div>
  );
}

// Market prediction component
function MarketPrediction() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-blue-500/10 rounded-2xl p-6 border border-blue-500/30">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 animate-pulse" />

      <div className="relative z-10">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-blue-500/20 border border-blue-500/40">
            <Briefcase className="h-6 w-6 text-blue-400" />
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-blue-300 text-lg flex items-center gap-2">
                AI Market Prediction
                <Zap className="h-4 w-4 text-yellow-400" />
              </h4>
              <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold border border-green-500/30">
                High Confidence
              </div>
            </div>

            <p className="text-gray-300 mb-4 leading-relaxed">
              Based on your skill profile and current market trends, you're
              positioned exceptionally well for the next 12-18 months in the
              software development sector.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <div className="flex items-center gap-2 text-sm bg-green-500/10 p-2 rounded-lg border border-green-500/20">
                <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0" />
                <span className="text-green-400 font-medium">
                  Job Availability: High
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm bg-yellow-500/10 p-2 rounded-lg border border-yellow-500/20">
                <Star className="h-4 w-4 text-yellow-400 flex-shrink-0" />
                <span className="text-yellow-400 font-medium">
                  Skill Match: 87%
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm bg-blue-500/10 p-2 rounded-lg border border-blue-500/20">
                <TrendingUp className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <span className="text-blue-400 font-medium">Growth: +23%</span>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700/50">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-[#FF9933]" />
                <span className="text-sm font-semibold text-gray-200">
                  Recommended Actions:
                </span>
              </div>
              <ul className="text-xs text-gray-400 space-y-1">
                <li>• Focus on React and Node.js for maximum impact</li>
                <li>• Consider cloud technologies (AWS/Azure) certification</li>
                <li>• Build 2-3 full-stack projects for portfolio</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function IndustryInsightsCard() {
  const topSkills = [
    {
      skill: "React",
      percentage: 95,
      isHot: true,
      growth: "28%",
      difficulty: "Medium",
    },
    {
      skill: "Python",
      percentage: 88,
      isHot: true,
      growth: "25%",
      difficulty: "Easy",
    },
    { skill: "Node.js", percentage: 82, growth: "22%", difficulty: "Medium" },
    {
      skill: "TypeScript",
      percentage: 76,
      growth: "35%",
      difficulty: "Medium",
    },
    {
      skill: "AWS",
      percentage: 70,
      isHot: true,
      growth: "40%",
      difficulty: "Hard",
    },
    { skill: "Docker", percentage: 65, growth: "30%", difficulty: "Medium" },
  ];

  const insights = [
    {
      icon: TrendingUp,
      label: "Market Growth",
      value: "Software development showing unprecedented growth",
      trend: "+23% YoY",
      color: "green",
      description: "Driven by digital transformation and AI adoption",
    },
    {
      icon: Wallet,
      label: "Salary Trends",
      value: "₹4-8 LPA for freshers, ₹12L+ for experienced",
      trend: "+15% from 2023",
      color: "orange",
      description: "Remote work driving salary normalization across cities",
    },
    {
      icon: Building,
      label: "Hiring Companies",
      value: "2,500+ active tech companies hiring",
      trend: "+180 new",
      color: "blue",
      description: "Mix of MNCs, startups, and product companies",
    },
    {
      icon: Users,
      label: "Job Market",
      value: "2.5M+ active positions nationwide",
      trend: "+18% Q4",
      color: "purple",
      description: "Highest demand in Bangalore, Hyderabad, Pune",
    },
  ];

  return (
    <Card className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm border border-gray-700/50 shadow-2xl overflow-hidden">
      {/* Animated background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF9933]/5 via-transparent to-blue-500/5 opacity-0 hover:opacity-100 transition-opacity duration-500" />

      <CardHeader className="pb-6 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#FF9933]/20 rounded-xl border border-[#FF9933]/30">
              <BarChart3 className="h-7 w-7 text-[#FF9933]" />
            </div>
            <div>
              <CardTitle className="text-white text-2xl font-bold flex items-center gap-2">
                Industry Insights & Trends
                <Award className="h-5 w-5 text-yellow-400" />
              </CardTitle>
              <CardDescription className="text-gray-300 mt-2 text-base">
                Software Development - Real-time market intelligence
              </CardDescription>
            </div>
          </div>

          <div className="text-right">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <div className="text-lg font-bold text-green-400">+23%</div>
            </div>
            <div className="text-sm text-gray-400">Market Growth</div>
            <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
              <Clock className="h-3 w-3" />
              Updated 2 hours ago
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-8 relative z-10">
        {/* Key Insights Grid */}
        <div className="grid gap-4">
          {insights.map((insight, index) => (
            <InsightItem key={index} {...insight} />
          ))}
        </div>

        {/* Enhanced Skills in Demand */}
        <div className="bg-gray-900/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Code className="h-6 w-6 text-[#FF9933]" />
              <div>
                <h3 className="font-bold text-white text-xl">
                  Most In-Demand Skills
                </h3>
                <p className="text-gray-400 text-sm">
                  Based on 10K+ job postings analysis
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 bg-gray-800/50 px-3 py-2 rounded-full border border-gray-700">
                Live Data
              </span>
            </div>
          </div>

          <div className="grid gap-4">
            {topSkills.map((item, index) => (
              <SkillDemand key={index} {...item} />
            ))}
          </div>

          <div className="mt-6 p-4 bg-[#FF9933]/10 rounded-xl border border-[#FF9933]/20">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-4 w-4 text-[#FF9933]" />
              <span className="text-[#FF9933] font-semibold text-sm">
                Skill Gap Alert
              </span>
            </div>
            <p className="text-gray-300 text-sm">
              Based on your profile, focus on <strong>TypeScript</strong> and{" "}
              <strong>AWS</strong> to maximize opportunities in the next 6
              months.
            </p>
          </div>
        </div>

        {/* Market Prediction Section */}
        <MarketPrediction />

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <Button className="flex-1 bg-gradient-to-r from-[#FF9933] to-[#FF6B35] hover:from-[#FF6B35] hover:to-[#FF9933] text-white font-semibold text-base py-3 shadow-lg hover:shadow-xl transition-all duration-300 group">
            <BarChart3 className="h-5 w-5 mr-2" />
            <span>View Detailed Report</span>
            <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            variant="outline"
            className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500 font-semibold text-base py-3"
          >
            <Target className="h-5 w-5 mr-2" />
            Customize Insights
          </Button>
        </div>

        {/* Additional market stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-700/50">
          {[
            {
              label: "Avg. Response Time",
              value: "3.2 days",
              color: "text-green-400",
            },
            {
              label: "Interview Success",
              value: "68%",
              color: "text-blue-400",
            },
            { label: "Remote Jobs", value: "47%", color: "text-purple-400" },
            {
              label: "Startup Openings",
              value: "1.2K",
              color: "text-orange-400",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-3 bg-gray-800/30 rounded-lg border border-gray-700/30"
            >
              <div className={`text-xl font-bold ${stat.color} mb-1`}>
                {stat.value}
              </div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
