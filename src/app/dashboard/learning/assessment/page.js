import AssessmentCard from "../../../../components/dashboard/learning/AssessmentCard";
import {
  ListChecks,
  Code,
  BrainCircuit,
  Trophy,
  Target,
  TrendingUp,
} from "lucide-react";

// Sample data for assessments
const assessments = [
  {
    title: "React.js Fundamentals",
    description:
      "Test your knowledge of core React concepts including hooks, state management, and component lifecycle.",
    questionCount: 20,
    timeLimit: 15,
    icon: ListChecks,
    difficulty: "Intermediate",
    category: "Frontend",
    completionRate: 85,
    status: "available",
  },
  {
    title: "JavaScript Coding Challenge",
    description:
      "Solve real-world problems using modern JavaScript ES6+ features and best practices.",
    questionCount: 1,
    timeLimit: 45,
    icon: Code,
    difficulty: "Advanced",
    category: "Programming",
    completionRate: 72,
    status: "available",
  },
  {
    title: "Data Structures & Algorithms",
    description:
      "Assess your understanding of fundamental computer science concepts and problem-solving skills.",
    questionCount: 25,
    timeLimit: 30,
    icon: BrainCircuit,
    difficulty: "Expert",
    category: "Computer Science",
    completionRate: 68,
    status: "locked",
  },
];

const stats = [
  {
    icon: Trophy,
    label: "Completed",
    value: "12",
    color: "text-emerald-400",
  },
  {
    icon: Target,
    label: "Average Score",
    value: "87%",
    color: "text-blue-400",
  },
  {
    icon: TrendingUp,
    label: "Skill Level",
    value: "Advanced",
    color: "text-orange-400",
  },
];

export default function SkillAssessmentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 text-center">
          <div className="relative inline-block mb-6">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-300 bg-clip-text text-transparent">
              Skill Assessment
            </h1>
            <div className="absolute -top-3 -right-3 flex space-x-1">
              <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse"></div>
              <div className="h-3 w-3 rounded-full bg-blue-400 animate-pulse delay-150"></div>
              <div className="h-3 w-3 rounded-full bg-orange-400 animate-pulse delay-300"></div>
            </div>
          </div>
          <p className="text-xl text-slate-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            Test and validate your skills with our comprehensive assessments.
            Track your progress and identify areas for improvement.
          </p>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300"
              >
                <div className="flex items-center justify-center mb-3">
                  <div
                    className={`p-3 rounded-full bg-slate-700/50 ${stat.color
                      .replace("text-", "bg-")
                      .replace("400", "400/20")}`}
                  >
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
                <div className="text-center">
                  <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assessment Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">
            Available Assessments
          </h2>
          <div className="flex flex-wrap gap-4 mb-8">
            {[
              "All",
              "Frontend",
              "Backend",
              "Full Stack",
              "Computer Science",
            ].map((category, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                  index === 0
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25"
                    : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Assessment Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {assessments.map((assessment, index) => (
            <AssessmentCard key={index} {...assessment} />
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-slate-800/80 to-slate-700/80 rounded-2xl p-8 border border-slate-600/30 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4">
              Need More Practice?
            </h3>
            <p className="text-slate-400 mb-6 max-w-md mx-auto">
              Explore our comprehensive learning modules to strengthen your
              skills before taking assessments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-amber-600 transition-all duration-200 shadow-lg shadow-orange-500/25">
                Browse Learning Paths
              </button>
              <button className="bg-slate-700/50 text-slate-300 px-8 py-3 rounded-lg font-semibold hover:bg-slate-600/50 border border-slate-600/50 transition-all duration-200">
                View Past Results
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
