import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import {
  MapPin,
  Wallet,
  Briefcase,
  Star,
  Clock,
  Users,
  Zap,
  ExternalLink,
  Bookmark,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

export default function JobCard({
  title,
  company,
  location,
  salary,
  match,
  skillsMissing,
  type,
  isRemote = false,
  companySize = "Medium",
  postedDays = 1,
  onApply,
  onViewDetails,
}) {
  const getMatchColor = (match) => {
    if (match >= 90)
      return "text-emerald-400 bg-emerald-500/10 border-emerald-500/30";
    if (match >= 80)
      return "text-green-400 bg-green-500/10 border-green-500/30";
    if (match >= 70)
      return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30";
    return "text-orange-400 bg-orange-500/10 border-orange-500/30";
  };

  const getTypeColor = (type) => {
    if (type === "Internship")
      return "text-blue-400 bg-blue-500/10 border-blue-500/30";
    if (type === "Full-time")
      return "text-purple-400 bg-purple-500/10 border-purple-500/30";
    return "text-slate-400 bg-slate-500/10 border-slate-500/30";
  };

  const getCompanySizeIcon = (size) => {
    if (size === "Startup") return Users;
    if (size === "Large") return Briefcase;
    return Users;
  };

  const CompanySizeIcon = getCompanySizeIcon(companySize);

  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border border-slate-700/50 hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 hover:scale-[1.02]">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-orange-500/[0.02] pointer-events-none" />

      {/* Bookmark button */}
      <button className="absolute top-4 right-4 z-10 p-1.5 rounded-full bg-slate-700/50 backdrop-blur-sm border border-slate-600/50 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-slate-600/50">
        <Bookmark className="h-4 w-4 text-slate-400 hover:text-white" />
      </button>

      {/* Match indicator */}
      <div className="absolute top-4 left-4 z-10">
        <div
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm border ${getMatchColor(
            match
          )}`}
        >
          <Star className="h-3 w-3" />
          <span>{match}% Match</span>
        </div>
      </div>

      <CardHeader className="pt-16 pb-3">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2 flex-1">
              <CardTitle className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors duration-200 line-clamp-2">
                {title}
              </CardTitle>
              <div className="flex items-center gap-2 text-slate-300">
                <CompanySizeIcon className="h-4 w-4 text-slate-400" />
                <span className="font-medium">{company}</span>
                <span className="text-xs px-2 py-0.5 bg-slate-700/50 rounded text-slate-400">
                  {companySize}
                </span>
              </div>
            </div>
            <div
              className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getTypeColor(
                type
              )}`}
            >
              {type}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pb-4">
        {/* Location and Remote indicator */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-300">
            <MapPin className="h-4 w-4 text-slate-400" />
            <span className="text-sm">{location}</span>
          </div>
          {isRemote && (
            <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30">
              Remote OK
            </span>
          )}
        </div>

        {/* Salary */}
        <div className="flex items-center gap-2 text-slate-300">
          <Wallet className="h-4 w-4 text-slate-400" />
          <span className="text-sm font-medium">{salary}</span>
        </div>

        {/* Posted time */}
        <div className="flex items-center gap-2 text-slate-400">
          <Clock className="h-4 w-4" />
          <span className="text-xs">
            Posted {postedDays} day{postedDays !== 1 ? "s" : ""} ago
          </span>
        </div>

        {/* Skills missing indicator */}
        {skillsMissing > 0 ? (
          <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <AlertTriangle className="h-4 w-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-amber-400 text-sm font-medium">
                Skills Gap Identified
              </p>
              <p className="text-amber-300 text-xs">
                You're missing {skillsMissing} key skill
                {skillsMissing > 1 ? "s" : ""}. Consider upskilling to improve
                your match.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
            <CheckCircle className="h-4 w-4 text-emerald-400" />
            <p className="text-emerald-400 text-sm font-medium">
              Perfect skill match!
            </p>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex gap-3 pt-0">
        <Button
          onClick={() => onApply && onApply()}
          className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold shadow-lg hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-200 transform active:scale-[0.98]"
        >
          <Zap className="h-4 w-4 mr-2" />
          Quick Apply
        </Button>
        <Button
          onClick={() => onViewDetails && onViewDetails()}
          variant="outline"
          className="flex-1 border-slate-600/50 bg-slate-700/30 hover:bg-slate-600/50 text-slate-300 hover:text-white hover:border-slate-500/50 transition-all duration-200"
        >
          <ExternalLink className="h-4 w-4 mr-2" />
          Details
        </Button>
      </CardFooter>

      {/* Bottom gradient indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
    </Card>
  );
}
