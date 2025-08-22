import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import {
  Calendar,
  MapPin,
  Clock,
  CheckCircle,
  Circle,
  PlayCircle,
  MoreHorizontal,
  ExternalLink,
  Tag,
} from "lucide-react";

export default function TimelineEvent({
  id,
  title,
  description,
  date,
  dateTime,
  icon: Icon,
  category,
  type,
  duration,
  location,
  status,
  isLast = false,
  isFirst = false,
}) {
  const [isHovered, setIsHovered] = useState(false);

  // Status configurations
  const statusConfig = {
    completed: {
      icon: CheckCircle,
      color: "text-green-400",
      bgColor: "bg-green-500/20",
      borderColor: "border-green-500/30",
      dotColor: "bg-green-500",
      lineColor: "bg-green-500/30",
    },
    current: {
      icon: PlayCircle,
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
      borderColor: "border-blue-500/30",
      dotColor: "bg-blue-500",
      lineColor: "bg-blue-500/30",
    },
    "in-progress": {
      icon: Circle,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/20",
      borderColor: "border-yellow-500/30",
      dotColor: "bg-yellow-500",
      lineColor: "bg-yellow-500/30",
    },
  };

  // Category color schemes
  const categoryColors = {
    Milestone: "from-purple-500 to-purple-700",
    Planning: "from-blue-500 to-blue-700",
    Learning: "from-green-500 to-green-700",
    Skill: "from-orange-500 to-orange-700",
    Career: "from-red-500 to-red-700",
  };

  const config = statusConfig[status] || statusConfig.completed;
  const StatusIcon = config.icon;

  return (
    <div
      className="relative flex gap-6 pb-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Timeline Line and Dot */}
      <div className="flex flex-col items-center relative">
        {/* Connection line from previous event */}
        {!isFirst && <div className={`w-0.5 h-8 ${config.lineColor} -mb-2`} />}

        {/* Event Dot/Icon */}
        <div
          className={`relative z-10 p-3 rounded-full border-4 border-gray-800 transition-all duration-500 ${config.bgColor} ${config.borderColor} group-hover:scale-110`}
        >
          {/* Outer glow effect */}
          <div
            className={`absolute inset-0 rounded-full ${config.dotColor} opacity-20 animate-pulse`}
          />

          {/* Main icon */}
          <div className="relative z-10 p-2 bg-gray-800 rounded-full">
            <Icon
              className={`h-6 w-6 ${config.color} transition-all duration-300`}
            />
          </div>

          {/* Status indicator */}
          <div className="absolute -top-1 -right-1">
            <StatusIcon
              className={`h-5 w-5 ${config.color} bg-gray-800 rounded-full p-0.5`}
            />
          </div>
        </div>

        {/* Connection line to next event */}
        {!isLast && <div className={`w-0.5 flex-1 ${config.lineColor} mt-2`} />}
      </div>

      {/* Event Content */}
      <div className="flex-1 min-w-0">
        <Card
          className={`bg-gradient-to-br from-gray-800 to-gray-850 border border-gray-700 transition-all duration-300 hover:border-gray-600 hover:shadow-lg group ${
            isHovered ? "transform -translate-y-1 shadow-xl" : ""
          }`}
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <CardTitle className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {title}
                  </CardTitle>
                  {/* Category badge */}
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full bg-gradient-to-r ${categoryColors[category]} text-white`}
                  >
                    {category}
                  </span>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  {description}
                </p>

                {/* Metadata */}
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <time dateTime={dateTime}>{date}</time>
                  </div>

                  {duration && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{duration}</span>
                    </div>
                  )}

                  {location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{location}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-1">
                    <Tag className="h-3 w-3" />
                    <span className="capitalize">{type}</span>
                  </div>
                </div>
              </div>

              {/* Action Menu */}
              <div className="flex items-center gap-2">
                <div
                  className={`px-2 py-1 text-xs font-medium rounded-full ${config.bgColor} ${config.color} border ${config.borderColor}`}
                >
                  {status === "in-progress"
                    ? "In Progress"
                    : status === "current"
                    ? "Current"
                    : "Completed"}
                </div>

                <button
                  className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-all opacity-0 group-hover:opacity-100"
                  title="More options"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>
          </CardHeader>

          {/* Progress bar for in-progress events */}
          {(status === "in-progress" || status === "current") && (
            <CardContent className="pt-0 pb-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span>Progress</span>
                  <span>{status === "current" ? "80%" : "65%"}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${
                      config.dotColor === "bg-blue-500"
                        ? "from-blue-500 to-blue-600"
                        : "from-yellow-500 to-yellow-600"
                    } transition-all duration-500 ease-out rounded-full`}
                    style={{ width: status === "current" ? "80%" : "65%" }}
                  >
                    <div className="h-full bg-white/20 rounded-full"></div>
                  </div>
                </div>
              </div>
            </CardContent>
          )}

          {/* Action buttons for current/in-progress events */}
          {(status === "in-progress" || status === "current") && (
            <CardContent className="pt-0 pb-4">
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-sm font-medium rounded-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                  <PlayCircle className="h-4 w-4" />
                  Continue
                </button>
                <button className="px-4 py-2 border border-gray-600 hover:border-gray-500 hover:bg-gray-700 text-gray-300 text-sm rounded-lg transition-all flex items-center gap-2">
                  <ExternalLink className="h-4 w-4" />
                  View Details
                </button>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Achievement badge for completed events */}
        {status === "completed" && isHovered && (
          <div className="absolute -right-2 -top-2 z-20">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-2 py-1 rounded-full text-xs font-medium shadow-lg animate-bounce">
              ✓ Done
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
