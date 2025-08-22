"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import { Badge } from "../../../../components/ui/badge";
import {
  Sparkles,
  BookOpen,
  HelpCircle,
  FileText,
  PlayCircle,
  Layers,
  BarChart2,
  Filter,
} from "lucide-react";

// --- Sample Data for Generated Content ---
const generatedContent = {
  quizzes: [
    {
      id: 1,
      title: "Physics - Kinematics Quiz",
      subject: "Physics",
      questions: 15,
      lastTaken: "2 days ago",
      score: 85,
    },
    {
      id: 2,
      title: "Organic Chemistry Nomenclature",
      subject: "Chemistry",
      questions: 20,
      lastTaken: "5 days ago",
      score: 92,
    },
    {
      id: 3,
      title: "Modern Indian History",
      subject: "History",
      questions: 25,
      lastTaken: "1 week ago",
      score: 78,
    },
  ],
  flashcards: [
    {
      id: 1,
      title: "Calculus Formulas",
      subject: "Mathematics",
      cards: 50,
      mastered: 35,
    },
    {
      id: 2,
      title: "Biology - Cell Structures",
      subject: "Biology",
      cards: 30,
      mastered: 28,
    },
    {
      id: 3,
      title: "Key Constitutional Articles",
      subject: "Political Science",
      cards: 45,
      mastered: 20,
    },
  ],
  summaries: [
    {
      id: 1,
      title: "Summary of 'The Great Gatsby'",
      subject: "Literature",
      pages: 5,
      date: "3 days ago",
    },
    {
      id: 2,
      title: "Thermodynamics Chapter Summary",
      subject: "Physics",
      pages: 8,
      date: "1 week ago",
    },
  ],
};

export default function GeneratedContentPage() {
  const [activeTab, setActiveTab] = useState("quizzes"); // quizzes, flashcards, summaries

  const stats = [
    {
      icon: Sparkles,
      value: "24",
      label: "Total Content Generated",
      color: "#A78BFA",
    },
    { icon: HelpCircle, value: "12", label: "Quizzes Taken", color: "#34D399" },
    {
      icon: Layers,
      value: "83",
      label: "Flashcards Mastered",
      color: "#60A5FA",
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "quizzes":
        return (
          <div className="space-y-4">
            {generatedContent.quizzes.map((quiz) => (
              <Card
                key={quiz.id}
                className="bg-gray-800/50 border-gray-700 hover:border-green-500/30 transition-all"
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <HelpCircle className="h-8 w-8 text-green-400 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">{quiz.title}</p>
                      <p className="text-sm text-gray-400">
                        {quiz.questions} Questions • Last Score: {quiz.score}%
                      </p>
                    </div>
                  </div>
                  <Button className="bg-green-500/20 hover:bg-green-500/30 text-green-300">
                    <PlayCircle className="h-4 w-4 mr-2" /> Start Quiz
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        );
      case "flashcards":
        return (
          <div className="space-y-4">
            {generatedContent.flashcards.map((deck) => (
              <Card
                key={deck.id}
                className="bg-gray-800/50 border-gray-700 hover:border-blue-500/30 transition-all"
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Layers className="h-8 w-8 text-blue-400 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">{deck.title}</p>
                      <p className="text-sm text-gray-400">
                        {deck.cards} Cards • {deck.mastered} Mastered (
                        {Math.round((deck.mastered / deck.cards) * 100)}%)
                      </p>
                    </div>
                  </div>
                  <Button className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-300">
                    <BookOpen className="h-4 w-4 mr-2" /> Review Deck
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        );
      case "summaries":
        return (
          <div className="space-y-4">
            {generatedContent.summaries.map((summary) => (
              <Card
                key={summary.id}
                className="bg-gray-800/50 border-gray-700 hover:border-orange-500/30 transition-all"
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <FileText className="h-8 w-8 text-orange-400 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">
                        {summary.title}
                      </p>
                      <p className="text-sm text-gray-400">
                        {summary.pages} Pages • Generated {summary.date}
                      </p>
                    </div>
                  </div>
                  <Button className="bg-orange-500/20 hover:bg-orange-500/30 text-orange-300">
                    <BookOpen className="h-4 w-4 mr-2" /> Read Summary
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-purple-400 mb-3">
            Generated Content
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed">
            Your personal library of AI-powered quizzes, flashcards, and
            summaries.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-gray-800/50 border-gray-700 p-6">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">
                  {stat.label}
                </CardTitle>
                <stat.icon
                  className="h-5 w-5 text-gray-500"
                  style={{ color: stat.color }}
                />
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-white">
                  {stat.value}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Area */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader className="border-b border-gray-700 p-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center space-x-2">
                <Button
                  onClick={() => setActiveTab("quizzes")}
                  variant="ghost"
                  className={`px-4 py-2 rounded-md text-sm font-medium ${
                    activeTab === "quizzes"
                      ? "bg-purple-500/20 text-purple-300"
                      : "text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  Quiz Library
                </Button>
                <Button
                  onClick={() => setActiveTab("flashcards")}
                  variant="ghost"
                  className={`px-4 py-2 rounded-md text-sm font-medium ${
                    activeTab === "flashcards"
                      ? "bg-purple-500/20 text-purple-300"
                      : "text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  Flashcard Decks
                </Button>
                <Button
                  onClick={() => setActiveTab("summaries")}
                  variant="ghost"
                  className={`px-4 py-2 rounded-md text-sm font-medium ${
                    activeTab === "summaries"
                      ? "bg-purple-500/20 text-purple-300"
                      : "text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  AI Summaries
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  <Filter className="h-4 w-4 mr-2" /> Filter by Subject
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">{renderContent()}</CardContent>
        </Card>

        {/* Quick Actions Section */}
        <div className="mt-8">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              size="lg"
              className="bg-green-500/20 hover:bg-green-500/30 text-green-300 border border-green-500/30 h-16 text-base"
            >
              <HelpCircle className="h-5 w-5 mr-2" /> Start a Random Quiz
            </Button>
            <Button
              size="lg"
              className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/30 h-16 text-base"
            >
              <Layers className="h-5 w-5 mr-2" /> Review Weakest Flashcards
            </Button>
            <Button
              size="lg"
              className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/30 h-16 text-base"
            >
              <Sparkles className="h-5 w-5 mr-2" /> Generate New Content
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
