"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { ArrowRight, Clock, Users } from "lucide-react";
import PropTypes from "prop-types";

// Color theme configurations
const colorThemes = {
  blue: {
    iconBg: "bg-blue-600/20",
    iconBorder: "border-blue-500/30",
    iconColor: "text-blue-400",
    hoverBorder: "hover:border-blue-400/50",
    accent: "bg-blue-500/10",
  },
  green: {
    iconBg: "bg-green-600/20",
    iconBorder: "border-green-500/30",
    iconColor: "text-green-400",
    hoverBorder: "hover:border-green-400/50",
    accent: "bg-green-500/10",
  },
  purple: {
    iconBg: "bg-purple-600/20",
    iconBorder: "border-purple-500/30",
    iconColor: "text-purple-400",
    hoverBorder: "hover:border-purple-400/50",
    accent: "bg-purple-500/10",
  },
  orange: {
    iconBg: "bg-[#FF9933]/20",
    iconBorder: "border-[#FF9933]/30",
    iconColor: "text-[#FF9933]",
    hoverBorder: "hover:border-[#FF9933]/50",
    accent: "bg-[#FF9933]/10",
  },
};

/**
 * CounselingTopicCard Component
 * Displays a counseling topic with interactive session start functionality
 *
 * @param {string} id - Unique identifier for the topic
 * @param {string} title - Topic title
 * @param {string} description - Topic description
 * @param {Component} icon - Lucide React icon component
 * @param {string} color - Color theme key
 * @param {string} estimatedTime - Estimated session duration
 */
export default function CounselingTopicCard({
  id,
  title,
  description,
  icon: Icon,
  color = "orange",
  estimatedTime = "15 min",
}) {
  const [isStarting, setIsStarting] = useState(false);
  const [sessionCount] = useState(Math.floor(Math.random() * 500) + 50); // Mock session count

  const theme = colorThemes[color] || colorThemes.orange;

  const handleStartSession = async () => {
    setIsStarting(true);

    // Simulate session initialization
    setTimeout(() => {
      setIsStarting(false);
      console.log(`Starting ${title} counseling session...`);
      // Navigate to specific counseling session
    }, 1500);
  };

  return (
    <Card
      className={`bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 ${theme.hoverBorder} transition-all duration-300 hover:shadow-xl hover:scale-[1.02] group relative overflow-hidden`}
    >
      {/* Subtle background accent */}
      <div
        className={`absolute top-0 right-0 w-24 h-24 ${theme.accent} rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity`}
      ></div>

      <CardHeader className="relative">
        <div className="flex items-start gap-4">
          <div
            className={`${theme.iconBg} ${theme.iconBorder} border p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
          >
            <Icon className={`h-6 w-6 ${theme.iconColor}`} />
          </div>

          <div className="flex-grow min-w-0">
            <CardTitle className="text-xl font-bold text-white mb-2 group-hover:text-gray-100 transition-colors">
              {title}
            </CardTitle>

            {/* Topic Metadata */}
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{estimatedTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                <span>{sessionCount}+ sessions</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative pt-0">
        <p className="text-sm text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors duration-300">
          {description}
        </p>

        <Button
          onClick={handleStartSession}
          disabled={isStarting}
          variant="outline"
          className="w-full justify-between border-gray-600 hover:border-gray-500 hover:bg-gray-700/50 text-white hover:text-white transition-all duration-300 group-hover:bg-gray-600/30 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <span className="font-medium">
            {isStarting ? (
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 border border-gray-400 border-t-white rounded-full animate-spin"></div>
                Starting...
              </div>
            ) : (
              "Start Session"
            )}
          </span>

          {!isStarting && (
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          )}
        </Button>

        {/* Progress indicator */}
        <div className="mt-3 flex items-center gap-2">
          <div className="flex-grow bg-gray-700/50 rounded-full h-1">
            <div
              className={`h-1 ${theme.iconBg} rounded-full transition-all duration-1000`}
              style={{ width: `${Math.min((sessionCount / 100) * 100, 100)}%` }}
            ></div>
          </div>
          <span className="text-xs text-gray-500">Popular</span>
        </div>
      </CardContent>

      {/* Hover glow effect */}
      <div
        className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border ${theme.iconColor.replace(
          "text-",
          "border-"
        )}/20`}
      ></div>
    </Card>
  );
}

// PropTypes for type checking
CounselingTopicCard.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  icon: PropTypes.elementType.isRequired,
  color: PropTypes.oneOf(["blue", "green", "purple", "orange"]),
  estimatedTime: PropTypes.string,
};

// Default props
CounselingTopicCard.defaultProps = {
  id: "",
  color: "orange",
  estimatedTime: "15 min",
};
