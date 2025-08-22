import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import {
  Map,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Star,
  Play,
  Trophy,
  Zap,
  Calendar,
  Target,
} from "lucide-react";

// Enhanced Roadmap step component
function RoadmapStep({
  title,
  description,
  status,
  duration,
  isLast = false,
  milestone,
  progress = 0,
}) {
  const getStatusIcon = () => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-6 w-6 text-green-400" />;
      case "current":
        return (
          <div className="relative">
            <Circle className="h-6 w-6 text-[#FF9933] fill-[#FF9933] animate-pulse" />
            <div className="absolute inset-0 rounded-full border-2 border-[#FF9933] animate-ping" />
          </div>
        );
      default:
        return <Circle className="h-6 w-6 text-gray-600" />;
    }
  };

  const getTextColor = () => {
    switch (status) {
      case "completed":
        return "text-green-300";
      case "current":
        return "text-[#FF9933]";
      default:
        return "text-gray-400";
    }
  };

  const getBgColor = () => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 border-green-500/20";
      case "current":
        return "bg-[#FF9933]/10 border-[#FF9933]/30";
      default:
        return "bg-gray-700/30 border-gray-700/50";
    }
  };

  return (
    <div
      className={`relative group transition-all duration-300 hover:scale-[1.02]`}
    >
      {/* Step Container */}
      <div
        className={`relative flex items-start gap-4 p-4 rounded-xl border ${getBgColor()} hover:shadow-lg transition-all duration-300`}
      >
        {/* Status Icon */}
        <div className="flex-shrink-0 mt-1 relative z-10">
          {getStatusIcon()}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className={`font-semibold text-lg ${getTextColor()}`}>
                {title}
              </h4>
              {milestone && <Trophy className="h-4 w-4 text-yellow-400" />}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 bg-gray-800/70 px-3 py-1 rounded-full border border-gray-600/50">
                <Clock className="h-3 w-3 inline mr-1" />
                {duration}
              </span>
            </div>
          </div>

          <p className="text-sm text-gray-300 mb-3 leading-relaxed">
            {description}
          </p>

          {/* Progress bar for current step */}
          {status === "current" && (
            <div className="mb-3">
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-[#FF9933] to-[#FF6B35] h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Action button for current step */}
          {status === "current" && (
            <Button
              size="sm"
              className="bg-[#FF9933] hover:bg-[#FF6B35] text-white"
            >
              Continue
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          )}
        </div>

        {/* Connecting Line */}
        {!isLast && (
          <div className="absolute left-7 top-16 w-0.5 h-full bg-gradient-to-b from-gray-600 to-transparent" />
        )}
      </div>

      {/* Hover effect */}
      <div
        className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
          status === "current" ? "bg-[#FF9933]/5" : "bg-gray-600/5"
        }`}
      />
    </div>
  );
}

export default function CareerRoadmapCard() {
  const roadmapSteps = [
    {
      title: "Foundation & Core Skills",
      description:
        "Master programming fundamentals, data structures, and algorithms. Build a strong technical foundation.",
      status: "completed",
      duration: "3 months",
      milestone: true,
    },
    {
      title: "Portfolio Development",
      description:
        "Create 3-5 impressive projects showcasing different technologies and problem-solving skills.",
      status: "current",
      duration: "2 months",
      progress: 65,
    },
    {
      title: "Real-world Experience",
      description:
        "Gain practical experience through internships, freelance work, or open-source contributions.",
      status: "upcoming",
      duration: "6 months",
    },
    {
      title: "Job Search & Placement",
      description:
        "Apply to target companies, prepare for interviews, and secure your first role.",
      status: "upcoming",
      duration: "3 months",
    },
  ];

  return (
    <Card className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm border border-gray-700/50 shadow-2xl overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FF9933]/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />

      <CardHeader className="pb-6 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#FF9933]/20 rounded-xl border border-[#FF9933]/30">
              <Map className="h-7 w-7 text-[#FF9933]" />
            </div>
            <div>
              <CardTitle className="text-white text-2xl font-bold flex items-center gap-2">
                3D Career Roadmap
                <Zap className="h-5 w-5 text-yellow-400" />
              </CardTitle>
              <CardDescription className="text-gray-300 mt-2 text-base">
                Your personalized journey from learning to earning
              </CardDescription>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-1 bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm border border-green-500/30">
              <CheckCircle2 className="h-4 w-4" />
              <span className="font-medium">On Track</span>
            </div>
            <div className="text-xs text-gray-400 flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              Updated today
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-8 relative z-10">
        {/* Interactive 3D Roadmap Preview */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FF9933]/20 to-purple-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative w-full h-56 bg-gradient-to-br from-gray-900/80 via-gray-800/60 to-gray-900/80 backdrop-blur-sm rounded-2xl border-2 border-dashed border-gray-600 overflow-hidden group-hover:border-[#FF9933]/50 transition-colors duration-300">
            {/* Animated particles */}
            <div className="absolute inset-0">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-[#FF9933] rounded-full opacity-60 animate-bounce"
                  style={{
                    left: `${20 + i * 15}%`,
                    top: `${30 + (i % 3) * 20}%`,
                    animationDelay: `${i * 0.2}s`,
                    animationDuration: "2s",
                  }}
                />
              ))}
            </div>

            <div className="flex flex-col items-center justify-center h-full relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <MapPin className="h-10 w-10 text-[#FF9933] animate-pulse" />
                <Target className="h-8 w-8 text-blue-400" />
                <Star className="h-7 w-7 text-yellow-400 animate-spin-slow" />
              </div>
              <h3 className="text-gray-200 font-bold text-xl mb-3 text-center">
                Interactive 3D Career Journey
              </h3>
              <p className="text-sm text-gray-400 mb-6 text-center max-w-md leading-relaxed">
                Explore your complete career path with immersive 3D
                visualization, interactive milestones, and personalized insights
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#FF9933] to-[#FF6B35] hover:from-[#FF6B35] hover:to-[#FF9933] text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-110"
              >
                <Play className="h-5 w-5 mr-2 group-hover:translate-x-1 transition-transform" />
                Launch 3D Experience
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Current Path Steps */}
        <div className="bg-gray-900/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-white text-xl flex items-center gap-2">
              <Target className="h-5 w-5 text-[#FF9933]" />
              Your Career Progress
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-400 bg-gray-800/50 px-3 py-2 rounded-full">
              <Clock className="h-4 w-4" />
              <span className="font-medium">14 months journey</span>
            </div>
          </div>

          <div className="space-y-4">
            {roadmapSteps.map((step, index) => (
              <RoadmapStep
                key={index}
                {...step}
                isLast={index === roadmapSteps.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Enhanced Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <Button className="flex-1 bg-gradient-to-r from-[#FF9933] to-[#FF6B35] hover:from-[#FF6B35] hover:to-[#FF9933] text-white font-semibold text-base py-3 shadow-lg hover:shadow-xl transition-all duration-300">
            <Map className="h-5 w-5 mr-2" />
            View Complete Roadmap
          </Button>
          <Button
            variant="outline"
            className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500 font-semibold text-base py-3"
          >
            <Target className="h-5 w-5 mr-2" />
            Customize Path
          </Button>
        </div>

        {/* Progress Summary */}
        <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-xl p-4 border border-green-500/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 font-semibold">Journey Progress</p>
              <p className="text-gray-300 text-sm">
                1 milestone completed, 3 upcoming
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-400">25%</div>
              <div className="text-xs text-gray-400">Overall completion</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
