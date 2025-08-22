import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { TrendingUp, ArrowUpRight } from "lucide-react";

export default function InsightCard({
  title,
  value,
  icon: Icon,
  subtitle,
  trend,
  color = "default",
}) {
  const colorClasses = {
    green: {
      icon: "text-green-400 bg-green-500/20 border-green-500/30",
      accent: "text-green-400",
      gradient: "from-green-500/10 to-green-600/5",
    },
    blue: {
      icon: "text-blue-400 bg-blue-500/20 border-blue-500/30",
      accent: "text-blue-400",
      gradient: "from-blue-500/10 to-blue-600/5",
    },
    yellow: {
      icon: "text-yellow-400 bg-yellow-500/20 border-yellow-500/30",
      accent: "text-yellow-400",
      gradient: "from-yellow-500/10 to-yellow-600/5",
    },
    purple: {
      icon: "text-purple-400 bg-purple-500/20 border-purple-500/30",
      accent: "text-purple-400",
      gradient: "from-purple-500/10 to-purple-600/5",
    },
    default: {
      icon: "text-[#FF9933] bg-[#FF9933]/20 border-[#FF9933]/30",
      accent: "text-[#FF9933]",
      gradient: "from-[#FF9933]/10 to-orange-500/5",
    },
  };

  const currentColor = colorClasses[color] || colorClasses.default;

  return (
    <Card
      className={`bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 hover:border-gray-600 transition-all duration-300 hover:shadow-lg group`}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <div className="space-y-1">
          <CardTitle className="text-sm font-medium text-gray-400 group-hover:text-gray-300 transition-colors">
            {title}
          </CardTitle>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </div>
        <div className={`p-2 rounded-lg border ${currentColor.icon}`}>
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-end justify-between">
          <div className="text-3xl font-bold text-white group-hover:text-gray-100 transition-colors">
            {value}
          </div>
          <ArrowUpRight className="h-4 w-4 text-gray-500 group-hover:text-gray-400 transition-colors" />
        </div>

        {trend && (
          <div className="flex items-center gap-1">
            <TrendingUp className={`h-3 w-3 ${currentColor.accent}`} />
            <span className={`text-xs font-medium ${currentColor.accent}`}>
              {trend}
            </span>
          </div>
        )}

        {/* Subtle progress indicator */}
        <div className="w-full bg-gray-700/50 rounded-full h-1">
          <div
            className={`bg-gradient-to-r ${currentColor.gradient} h-1 rounded-full w-3/4 transition-all duration-500`}
          />
        </div>
      </CardContent>
    </Card>
  );
}
