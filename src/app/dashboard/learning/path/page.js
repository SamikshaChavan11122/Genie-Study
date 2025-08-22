import PathStepCard from "../../../../components/dashboard/learning/PathStepCard";
import { Clock } from "lucide-react";

// Sample data for the learning path
const learningPath = [
  {
    title: "HTML & CSS Basics",
    description:
      "Learn the foundational building blocks of the web with modern CSS techniques and responsive design principles.",
    status: "complete",
    duration: "4 hours",
  },
  {
    title: "JavaScript Fundamentals",
    description:
      "Master the core concepts of JavaScript, including ES6+ features, async programming, and DOM manipulation.",
    status: "complete",
    duration: "8 hours",
  },
  {
    title: "React.js Development",
    description:
      "Build dynamic and interactive user interfaces with React hooks, state management, and component patterns.",
    status: "progress",
    duration: "12 hours",
  },
  {
    title: "Node.js & Express",
    description:
      "Create powerful backend servers, RESTful APIs, and learn server-side JavaScript development.",
    status: "locked",
    duration: "10 hours",
  },
  {
    title: "Databases (MongoDB)",
    description:
      "Learn to store, query, and manage data for your applications with NoSQL database concepts.",
    status: "locked",
    duration: "6 hours",
  },
];

export default function MyLearningPathPage() {
  const completedSteps = learningPath.filter(
    (step) => step.status === "complete"
  ).length;
  const totalSteps = learningPath.length;
  const progressPercentage = (completedSteps / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 text-center">
          <div className="relative inline-block">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-300 bg-clip-text text-transparent mb-4">
              My Learning Path
            </h1>
            <div className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 animate-pulse"></div>
          </div>
          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Your AI-curated journey to becoming a Full Stack Developer. Follow
            this structured path to master modern web development.
          </p>

          {/* Progress Overview */}
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-semibold text-white">
                Overall Progress
              </span>
              <span className="text-2xl font-bold text-orange-400">
                {completedSteps}/{totalSteps}
              </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-orange-500/30"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <p className="text-sm text-slate-400 mt-2">
              {progressPercentage.toFixed(0)}% Complete
            </p>
          </div>
        </div>

        {/* Learning Path Timeline */}
        <div className="space-y-8">
          {learningPath.map((step, index) => (
            <PathStepCard
              key={index}
              {...step}
              isLast={index === learningPath.length - 1}
            />
          ))}
        </div>

        {/* Footer Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-slate-800/80 to-slate-700/80 rounded-2xl p-8 border border-slate-600/30 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Level Up?
            </h3>
            <p className="text-slate-400 mb-6 max-w-md mx-auto">
              Continue your journey and unlock advanced topics as you progress
              through each module.
            </p>
            <button className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-amber-600 transition-all duration-200 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40">
              View All Courses
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
