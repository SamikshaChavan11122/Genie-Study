import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";
import { Separator } from "../../components/ui/separator";
import {
  ArrowRight,
  Target,
  BookOpen,
  Users,
  Briefcase,
  TrendingUp,
  Calendar,
  Award,
  ExternalLink,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#0F172A] p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back!</h1>
          <p className="text-gray-400">Here's your career progress overview</p>
        </div>

        {/* Top Row Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Journey Progress Card */}
          <Card className="bg-[#1E293B] border-[#334155] hover:border-[#475569] transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-[#F97316]" />
                <CardTitle className="text-white text-lg">
                  Your Journey
                </CardTitle>
              </div>
              <CardDescription className="text-gray-300 text-sm">
                Student → Job Seeker
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="w-full bg-[#334155] rounded-full h-2">
                  <div
                    className="bg-[#F97316] h-2 rounded-full transition-all duration-500"
                    style={{ width: "60%" }}
                  />
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-400">Progress</p>
                  <p className="text-sm font-semibold text-[#F97316]">
                    60% Complete
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Today's Focus Card */}
          <Card className="bg-[#1E293B] border-[#334155] hover:border-[#475569] transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#F97316]" />
                <CardTitle className="text-white text-lg">
                  Today's Focus
                </CardTitle>
              </div>
              <CardDescription className="text-gray-300 text-sm">
                Your top priorities for today
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <TaskItem text="Complete Python Quiz" completed={false} />
                <TaskItem text="Update Resume Keywords" completed={true} />
                <TaskItem text="Schedule Mock Interview" completed={false} />
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions Card */}
          <Card className="bg-[#1E293B] border-[#334155] hover:border-[#475569] transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-[#F97316]" />
                <CardTitle className="text-white text-lg">
                  Quick Actions
                </CardTitle>
              </div>
              <CardDescription className="text-gray-300 text-sm">
                Jump right back into your tasks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ActionButton
                icon={<Briefcase className="h-4 w-4" />}
                text="Find Jobs"
              />
              <ActionButton
                icon={<BookOpen className="h-4 w-4" />}
                text="Learn New Skills"
              />
              <ActionButton
                icon={<Users className="h-4 w-4" />}
                text="Find Mentors"
              />
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Smart Recommendations */}
          <Card className="lg:col-span-8 bg-[#1E293B] border-[#334155]">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white text-xl">
                    Smart Recommendations
                  </CardTitle>
                  <CardDescription className="text-gray-400 mt-1">
                    Based on your profile, goals, and market demand
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-[#F97316] hover:text-[#EA580C] hover:bg-[#292D3E] border border-transparent hover:border-[#334155]"
                >
                  View All
                  <ExternalLink className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <RecommendationItem
                  title="Frontend Developer - TCS"
                  subtitle="Nagpur, MH • Posted 2 days ago"
                  type="Job"
                  match="95% match"
                />
                <div className="border-t border-[#334155] my-3" />
                <RecommendationItem
                  title="React Advanced Course"
                  subtitle="Free on YouTube • 4.8★ rating"
                  type="Course"
                  match="Recommended"
                />
                <div className="border-t border-[#334155] my-3" />
                <RecommendationItem
                  title="Connect with Rahul Sharma"
                  subtitle="5 YOE at Google • Mutual connections: 3"
                  type="Mentor"
                  match="Great fit"
                />
                <div className="border-t border-[#334155] my-3" />
                <RecommendationItem
                  title="Complete Python Certification"
                  subtitle="Boosts profile visibility by 15%"
                  type="Goal"
                  match="Priority"
                />
              </div>
            </CardContent>
          </Card>

          {/* Progress Overview */}
          <Card className="lg:col-span-4 bg-[#1E293B] border-[#334155]">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#F97316]" />
                <CardTitle className="text-white text-lg">
                  Career Readiness
                </CardTitle>
              </div>
              <CardDescription className="text-gray-400">
                Your overall progress metrics
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <ProgressRing label="Technical Skills" value={75} />
              <ProgressRing label="Career Path" value={45} />
              <ProgressRing label="Networking" value={30} />
              <ProgressRing label="Confidence" value={85} />
            </CardContent>
          </Card>
        </div>

        {/* Stats Row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Applications Sent" value="23" change="+12%" />
          <StatCard title="Interviews Scheduled" value="3" change="+2" />
          <StatCard title="Skills Learned" value="12" change="+3 this week" />
          <StatCard
            title="Network Connections"
            value="156"
            change="+8 this month"
          />
        </div>
      </div>
    </div>
  );
}

// Helper Components
function TaskItem({ text, completed }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`w-2 h-2 rounded-full ${
          completed ? "bg-green-500" : "bg-[#64748B]"
        }`}
      />
      <span
        className={`text-sm ${
          completed ? "text-gray-400 line-through" : "text-gray-300"
        }`}
      >
        {text}
      </span>
    </div>
  );
}

function ActionButton({ icon, text }) {
  return (
    <Button
      variant="outline"
      className="w-full justify-start gap-3 border-[#334155] bg-transparent text-gray-300 hover:bg-[#292D3E] hover:border-[#475569] hover:text-white transition-all duration-200"
    >
      {icon}
      {text}
    </Button>
  );
}

function RecommendationItem({ title, subtitle, type, match }) {
  const typeStyles = {
    Job: {
      bg: "bg-blue-500/20",
      text: "text-blue-400",
      border: "border-blue-500/30",
    },
    Course: {
      bg: "bg-green-500/20",
      text: "text-green-400",
      border: "border-green-500/30",
    },
    Mentor: {
      bg: "bg-purple-500/20",
      text: "text-purple-400",
      border: "border-purple-500/30",
    },
    Goal: {
      bg: "bg-yellow-500/20",
      text: "text-yellow-400",
      border: "border-yellow-500/30",
    },
  };

  const style = typeStyles[type];

  return (
    <div className="group flex items-center justify-between p-4 rounded-lg hover:bg-[#292D3E] transition-all duration-200 cursor-pointer">
      <div className="flex-1 min-w-0">
        <p className="font-medium text-white group-hover:text-[#F97316] transition-colors text-base">
          {title}
        </p>
        <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3 ml-4">
        <div className="text-right">
          <span
            className={`inline-flex px-3 py-1 text-xs font-medium rounded-full border ${style.bg} ${style.text} ${style.border}`}
          >
            {type}
          </span>
          <p className="text-xs text-gray-500 mt-1">{match}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-gray-400 hover:text-[#F97316] hover:bg-[#292D3E] transition-colors"
        >
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function ProgressRing({ label, value }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-300">{label}</span>
        <span className="text-sm font-bold text-[#F97316]">{value}%</span>
      </div>
      <div className="w-full bg-[#334155] rounded-full h-2">
        <div
          className="bg-[#F97316] h-2 rounded-full transition-all duration-500"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function StatCard({ title, value, change }) {
  return (
    <Card className="bg-[#1E293B] border-[#334155] hover:border-[#475569] transition-colors">
      <CardContent className="p-4">
        <div className="space-y-2">
          <p className="text-sm text-gray-400">{title}</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-xs text-green-400 font-medium">{change}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
