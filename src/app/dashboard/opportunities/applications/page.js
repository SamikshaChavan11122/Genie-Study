"use client";

import React, { useState } from "react";
import ApplicationCard from "../../../../components/dashboard/opportunity/ApplicationCard";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import {
  FileText,
  Clock,
  Calendar,
  MessageSquare,
  Gift,
  XCircle,
  TrendingUp,
  BarChart3,
  Filter,
  Download,
  RefreshCw,
} from "lucide-react";

// Enhanced sample data for applications
const applications = {
  applied: [
    {
      id: 1,
      title: "Frontend Developer",
      company: "TCS",
      dateApplied: "Apr 10, 2024",
      status: "applied",
      priority: "high",
      location: "Mumbai, MH",
      salary: "₹4.5 - 6 LPA",
    },
    {
      id: 2,
      title: "Junior Full Stack Developer",
      company: "Local Startup",
      dateApplied: "Apr 12, 2024",
      status: "applied",
      priority: "medium",
      location: "Pune, MH",
      salary: "₹3.5 - 5 LPA",
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "Design Studio",
      dateApplied: "Apr 14, 2024",
      status: "applied",
      priority: "low",
      location: "Remote",
      salary: "₹4 - 7 LPA",
    },
  ],
  interview: [
    {
      id: 4,
      title: "React Native Developer",
      company: "Infosys",
      dateApplied: "Apr 05, 2024",
      status: "interview",
      priority: "high",
      location: "Bangalore, KA",
      salary: "₹5 - 7.5 LPA",
      interviewDate: "Apr 20, 2024",
    },
    {
      id: 5,
      title: "Full Stack Engineer",
      company: "Tech Innovations",
      dateApplied: "Apr 08, 2024",
      status: "interview",
      priority: "high",
      location: "Hyderabad, TS",
      salary: "₹6 - 9 LPA",
      interviewDate: "Apr 22, 2024",
    },
  ],
  offer: [
    {
      id: 6,
      title: "Web Developer Intern",
      company: "Creative Solutions",
      dateApplied: "Mar 28, 2024",
      status: "offer",
      priority: "high",
      location: "Delhi, DL",
      salary: "₹2.5 - 3.5 LPA",
      offerAmount: "₹3.2 LPA",
    },
  ],
  rejected: [
    {
      id: 7,
      title: "Backend Developer (Python)",
      company: "Wipro",
      dateApplied: "Apr 02, 2024",
      status: "rejected",
      priority: "medium",
      location: "Chennai, TN",
      salary: "₹4 - 6 LPA",
      rejectionReason: "Experience requirements not met",
    },
    {
      id: 8,
      title: "DevOps Engineer",
      company: "Cloud Systems",
      dateApplied: "Mar 25, 2024",
      status: "rejected",
      priority: "low",
      location: "Noida, UP",
      salary: "₹7 - 10 LPA",
      rejectionReason: "Position filled",
    },
  ],
};

// Enhanced StatusColumn component
function StatusColumn({ title, count, color, bgColor, icon: Icon, children }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between p-4 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${bgColor}`}>
            <Icon className="h-4 w-4 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">{title}</h2>
            <span className="text-sm text-slate-400">
              {count} application{count !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
        <div className={`w-3 h-3 rounded-full ${color}`}></div>
      </div>

      <div className="space-y-3 min-h-[200px]">{children}</div>
    </div>
  );
}

// Enhanced StatCard component
function StatCard({ title, value, icon: Icon, color, bgColor, trend }) {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 hover:scale-[1.02]">
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-blue-500/[0.02] pointer-events-none" />

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-slate-400">
            {title}
          </CardTitle>
          <div className={`p-2 rounded-lg ${bgColor}`}>
            <Icon className="h-4 w-4 text-white" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-end justify-between">
          <p className="text-3xl font-bold text-white">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 text-xs">
              <TrendingUp className="h-3 w-3 text-green-400" />
              <span className="text-green-400">{trend}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function MyApplicationsPage() {
  const [filterStatus, setFilterStatus] = useState("all");

  const handleCardAction = (action, applicationId, title) => {
    console.log(`${action} application: ${title} (ID: ${applicationId})`);
    // Add your application action logic here
  };

  const totalApplications = Object.values(applications).flat().length;
  const successRate = Math.round(
    ((applications.offer.length + applications.interview.length) /
      totalApplications) *
      100
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Header Section */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur-3xl" />
          <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <FileText className="h-6 w-6 text-blue-400" />
                  </div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                    My Applications
                  </h1>
                </div>
                <p className="text-lg text-slate-300 max-w-2xl">
                  Track and manage all your job applications in one place. Stay
                  organized and never miss an opportunity.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="border-slate-600/50 bg-slate-700/30 hover:bg-slate-600/50 text-slate-300 hover:text-white transition-all duration-200"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button
                  variant="outline"
                  className="border-slate-600/50 bg-slate-700/30 hover:bg-slate-600/50 text-slate-300 hover:text-white transition-all duration-200"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Applied"
            value={applications.applied.length}
            icon={FileText}
            color="text-blue-400"
            bgColor="bg-blue-500/20"
            trend="+2 this week"
          />
          <StatCard
            title="Interviews"
            value={applications.interview.length}
            icon={MessageSquare}
            color="text-amber-400"
            bgColor="bg-amber-500/20"
            trend="+1 scheduled"
          />
          <StatCard
            title="Offers Received"
            value={applications.offer.length}
            icon={Gift}
            color="text-emerald-400"
            bgColor="bg-emerald-500/20"
          />
          <StatCard
            title="Success Rate"
            value={`${successRate}%`}
            icon={BarChart3}
            color="text-purple-400"
            bgColor="bg-purple-500/20"
          />
        </div>

        {/* Application Pipeline */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <BarChart3 className="h-5 w-5 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">
              Application Pipeline
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-600 to-transparent" />
          </div>

          {/* Enhanced Kanban Board */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
            <StatusColumn
              title="Applied"
              count={applications.applied.length}
              color="bg-blue-500"
              bgColor="bg-blue-500/20"
              icon={FileText}
            >
              {applications.applied.map((app) => (
                <ApplicationCard
                  key={app.id}
                  {...app}
                  onAction={(action) =>
                    handleCardAction(action, app.id, app.title)
                  }
                />
              ))}
            </StatusColumn>

            <StatusColumn
              title="Interview"
              count={applications.interview.length}
              color="bg-amber-500"
              bgColor="bg-amber-500/20"
              icon={MessageSquare}
            >
              {applications.interview.map((app) => (
                <ApplicationCard
                  key={app.id}
                  {...app}
                  onAction={(action) =>
                    handleCardAction(action, app.id, app.title)
                  }
                />
              ))}
            </StatusColumn>

            <StatusColumn
              title="Offer"
              count={applications.offer.length}
              color="bg-emerald-500"
              bgColor="bg-emerald-500/20"
              icon={Gift}
            >
              {applications.offer.map((app) => (
                <ApplicationCard
                  key={app.id}
                  {...app}
                  onAction={(action) =>
                    handleCardAction(action, app.id, app.title)
                  }
                />
              ))}
            </StatusColumn>

            <StatusColumn
              title="Rejected"
              count={applications.rejected.length}
              color="bg-rose-500"
              bgColor="bg-rose-500/20"
              icon={XCircle}
            >
              {applications.rejected.map((app) => (
                <ApplicationCard
                  key={app.id}
                  {...app}
                  onAction={(action) =>
                    handleCardAction(action, app.id, app.title)
                  }
                />
              ))}
            </StatusColumn>
          </div>
        </div>

        {/* Application Tips */}
        <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <TrendingUp className="h-5 w-5 text-green-400" />
            </div>
            <h3 className="text-xl font-semibold text-white">
              Application Tips
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 bg-slate-700/30 rounded-lg border border-slate-600/30">
              <h4 className="font-medium text-blue-400 mb-2">Follow Up</h4>
              <p className="text-slate-300">
                Send a polite follow-up email 1-2 weeks after applying.
              </p>
            </div>
            <div className="p-4 bg-slate-700/30 rounded-lg border border-slate-600/30">
              <h4 className="font-medium text-amber-400 mb-2">
                Interview Prep
              </h4>
              <p className="text-slate-300">
                Research the company and practice common interview questions.
              </p>
            </div>
            <div className="p-4 bg-slate-700/30 rounded-lg border border-slate-600/30">
              <h4 className="font-medium text-green-400 mb-2">
                Stay Organized
              </h4>
              <p className="text-slate-300">
                Keep track of deadlines and important dates for each
                application.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
