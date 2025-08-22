import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import {
  ArrowRight,
  TrendingUp,
  Wallet,
  Clock,
  Users,
  Code,
  Settings,
  BarChart3,
  Target,
  Briefcase,
  Shield,
  Cloud,
  Brain,
  Megaphone,
  FileText,
  MapPin,
  GraduationCap,
  Star,
  ExternalLink,
} from "lucide-react";

// Enhanced icon mapping for different career types
const iconMap = {
  code: Code,
  settings: Settings,
  chart: BarChart3,
  target: Target,
  briefcase: Briefcase,
  security: Shield,
  cloud: Cloud,
  brain: Brain,
  marketing: Megaphone,
  analysis: FileText,
};

export default function CareerInfoCard({
  id,
  title,
  description,
  salary,
  salaryRange,
  demand,
  skills,
  experience,
  growth,
  iconType,
  color,
  jobCount,
  category,
  educationLevel,
  workMode,
}) {
  const IconComponent = iconMap[iconType] || Code;

  const colorClasses = {
    blue: {
      gradient: "from-blue-500/20 to-blue-600/10",
      border: "border-blue-500/30",
      icon: "text-blue-400",
      accent: "group-hover:border-blue-400",
    },
    green: {
      gradient: "from-green-500/20 to-green-600/10",
      border: "border-green-500/30",
      icon: "text-green-400",
      accent: "group-hover:border-green-400",
    },
    purple: {
      gradient: "from-purple-500/20 to-purple-600/10",
      border: "border-purple-500/30",
      icon: "text-purple-400",
      accent: "group-hover:border-purple-400",
    },
    orange: {
      gradient: "from-orange-500/20 to-orange-600/10",
      border: "border-orange-500/30",
      icon: "text-orange-400",
      accent: "group-hover:border-orange-400",
    },
    pink: {
      gradient: "from-pink-500/20 to-pink-600/10",
      border: "border-pink-500/30",
      icon: "text-pink-400",
      accent: "group-hover:border-pink-400",
    },
    cyan: {
      gradient: "from-cyan-500/20 to-cyan-600/10",
      border: "border-cyan-500/30",
      icon: "text-cyan-400",
      accent: "group-hover:border-cyan-400",
    },
    red: {
      gradient: "from-red-500/20 to-red-600/10",
      border: "border-red-500/30",
      icon: "text-red-400",
      accent: "group-hover:border-red-400",
    },
  };

  const demandColors = {
    High: "bg-yellow-500/20 text-yellow-300 border-yellow-500/40",
    "Very High": "bg-red-500/20 text-red-300 border-red-500/40",
    Medium: "bg-blue-500/20 text-blue-300 border-blue-500/40",
  };

  const workModeColors = {
    "Remote Friendly": "bg-green-500/20 text-green-300",
    Hybrid: "bg-blue-500/20 text-blue-300",
    "On-site": "bg-gray-500/20 text-gray-300",
  };

  const currentColor = colorClasses[color] || colorClasses.blue;

  // Calculate salary average for display
  const avgSalary = salaryRange
    ? ((salaryRange.min + salaryRange.max) / 2 / 100000).toFixed(1)
    : "N/A";

  return (
    <Card className="bg-gray-800 border-gray-700 hover:border-[#FF9933] transition-all duration-300 hover:shadow-xl hover:shadow-[#FF9933]/10 group h-full flex flex-col relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FF9933]/10 via-transparent to-transparent"></div>
      </div>

      <CardHeader className="pb-4 relative">
        <div className="flex items-start justify-between mb-4">
          <div
            className={`p-3 rounded-xl bg-gradient-to-br ${currentColor.gradient} border ${currentColor.border} backdrop-blur-sm`}
          >
            <IconComponent className={`h-6 w-6 ${currentColor.icon}`} />
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge
              variant="outline"
              className={`text-xs font-medium border ${demandColors[demand]} backdrop-blur-sm`}
            >
              {demand} Demand
            </Badge>
            <Badge
              variant="outline"
              className={`text-xs ${
                workModeColors[workMode] || workModeColors["Hybrid"]
              } border-0`}
            >
              <MapPin className="h-3 w-3 mr-1" />
              {workMode}
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white text-xl group-hover:text-[#FF9933] transition-colors leading-tight">
              {title}
            </CardTitle>
            <Badge
              variant="outline"
              className="text-xs text-gray-400 border-gray-600"
            >
              {category}
            </Badge>
          </div>
          <CardDescription className="text-gray-400 text-sm leading-relaxed line-clamp-3">
            {description}
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-5 relative">
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <Wallet className="h-4 w-4 text-[#FF9933]" />
              <span className="text-xs text-gray-400">Salary Range</span>
            </div>
            <div className="text-white font-semibold">{salary}</div>
            <div className="text-xs text-gray-500">Avg: ₹{avgSalary}L</div>
          </div>

          <div className="bg-gray-900/50 rounded-lg p-3 border border-gray-700">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="h-4 w-4 text-[#FF9933]" />
              <span className="text-xs text-gray-400">Growth Rate</span>
            </div>
            <div className="text-green-400 font-semibold">{growth}</div>
            <div className="text-xs text-gray-500">YoY increase</div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-gray-300">
              <Clock className="h-4 w-4 text-[#FF9933]" />
              <span className="text-gray-400">Experience:</span>
              <span className="text-white font-medium">{experience}</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-gray-300">
              <Users className="h-4 w-4 text-[#FF9933]" />
              <span className="text-gray-400">Openings:</span>
              <span className="text-white font-medium">{jobCount}</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-gray-300">
              <GraduationCap className="h-4 w-4 text-[#FF9933]" />
              <span className="text-gray-400">Education:</span>
              <span className="text-white font-medium">{educationLevel}</span>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-[#FF9933]" />
            <span className="text-xs text-gray-400 font-medium">
              Key Skills Required:
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills &&
              skills.slice(0, 5).map((skill, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="text-xs px-2 py-1 bg-gray-700/50 text-gray-300 border-gray-600 hover:border-[#FF9933] hover:text-[#FF9933] transition-colors"
                >
                  {skill}
                </Badge>
              ))}
            {skills && skills.length > 5 && (
              <Badge
                variant="outline"
                className="text-xs px-2 py-1 bg-gray-700/50 text-gray-400 border-gray-600"
              >
                +{skills.length - 5} more
              </Badge>
            )}
          </div>
        </div>

        {/* Demand Indicator */}
        <div className="bg-gray-900/30 rounded-lg p-3 border border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400">Market Demand</span>
            <span className="text-xs text-gray-500">Industry Rating</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  demand === "Very High"
                    ? "bg-red-500"
                    : demand === "High"
                    ? "bg-yellow-500"
                    : "bg-blue-500"
                }`}
                style={{
                  width:
                    demand === "Very High"
                      ? "90%"
                      : demand === "High"
                      ? "75%"
                      : "60%",
                }}
              ></div>
            </div>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < (demand === "Very High" ? 5 : demand === "High" ? 4 : 3)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-600"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-4 relative">
        <div className="w-full space-y-3">
          <Button
            variant="outline"
            className="w-full justify-between border-gray-600 bg-transparent text-gray-300 hover:bg-[#FF9933] hover:border-[#FF9933] hover:text-white transition-all duration-300 group/btn h-11"
          >
            <span className="font-medium">Explore Career Path</span>
            <div className="flex items-center gap-1">
              <ExternalLink className="h-4 w-4 group-hover/btn:scale-110 transition-transform" />
              <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
            </div>
          </Button>

          <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              Actively Hiring
            </span>
            <span>•</span>
            <span>Updated 2 days ago</span>
          </div>
        </div>
      </CardFooter>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#FF9933]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </Card>
  );
}
