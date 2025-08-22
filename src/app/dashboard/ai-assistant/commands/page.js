"use client";

import React from "react";
import CommandItem from "../../../../components/dashboard/ai/CommandItem";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";

// Navigation commands configuration
const navigationCommands = [
  {
    id: "nav-1",
    command: "Go to dashboard",
    description: "Navigates to the main dashboard.",
  },
  {
    id: "nav-2",
    command: "Show me my career path",
    description: "Opens the 'My Career Path' page.",
  },
  {
    id: "nav-3",
    command: "Open learning center",
    description: "Navigates to the Learning Center.",
  },
];

// Action commands configuration
const actionCommands = [
  {
    id: "action-1",
    command: "Find jobs for frontend developer",
    description: "Searches for jobs with the specified role.",
  },
  {
    id: "action-2",
    command: "What should I learn next?",
    description: "Asks the AI for learning recommendations.",
  },
  {
    id: "action-3",
    command: "Start a mock interview",
    description: "Initiates an AI-powered mock interview session.",
  },
];

/**
 * VoiceCommandsPage Component
 * Displays available voice commands organized by category
 */
export default function VoiceCommandsPage() {
  return (
    <div className="min-h-screen bg-gray-950 p-6">
      {/* Page Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">
          Voice Commands
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
          Use your voice to navigate and interact with the platform efficiently.
          Speak naturally and let AI assist you.
        </p>
      </header>

      {/* Commands Grid */}
      <div className="grid gap-8 max-w-6xl">
        {/* Navigation Commands Card */}
        <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl font-semibold text-white flex items-center gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              Navigation Commands
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {navigationCommands.map((cmd) => (
              <CommandItem
                key={cmd.id}
                command={cmd.command}
                description={cmd.description}
              />
            ))}
          </CardContent>
        </Card>

        {/* Action Commands Card */}
        <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl font-semibold text-white flex items-center gap-3">
              <div className="w-2 h-2 bg-[#FF9933] rounded-full"></div>
              AI & Action Commands
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {actionCommands.map((cmd) => (
              <CommandItem
                key={cmd.id}
                command={cmd.command}
                description={cmd.description}
              />
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Footer Note */}
      <footer className="mt-12 text-center">
        <p className="text-gray-500 text-sm">
          Pro tip: Commands are case-insensitive and work with natural speech
          patterns
        </p>
      </footer>
    </div>
  );
}
