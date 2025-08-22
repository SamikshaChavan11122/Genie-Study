import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import {
  MoreHorizontal,
  Calendar,
  MapPin,
  DollarSign,
  Clock,
  Eye,
  Edit,
  Trash2,
  ExternalLink,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Gift,
  MessageSquare,
  Star,
} from "lucide-react";

export default function ApplicationCard({
  title,
  company,
  dateApplied,
  status = "applied",
  priority = "medium",
  location,
  salary,
  interviewDate,
  offerAmount,
  rejectionReason,
  onAction,
}) {
  const [showActions, setShowActions] = useState(false);

  const getStatusConfig = (status) => {
    const configs = {
      applied: {
        color: "text-blue-400",
        bgColor: "bg-blue-500/10",
        borderColor: "border-blue-500/30",
        icon: Clock,
        label: "Applied",
      },
      interview: {
        color: "text-amber-400",
        bgColor: "bg-amber-500/10",
        borderColor: "border-amber-500/30",
        icon: MessageSquare,
        label: "Interview",
      },
      offer: {
        color: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
        borderColor: "border-emerald-500/30",
        icon: Gift,
        label: "Offer",
      },
      rejected: {
        color: "text-rose-400",
        bgColor: "bg-rose-500/10",
        borderColor: "border-rose-500/30",
        icon: XCircle,
        label: "Rejected",
      },
    };
    return configs[status] || configs.applied;
  };

  const getPriorityConfig = (priority) => {
    const configs = {
      high: {
        color: "text-red-400",
        bgColor: "bg-red-500/20",
        label: "High",
      },
      medium: {
        color: "text-yellow-400",
        bgColor: "bg-yellow-500/20",
        label: "Medium",
      },
      low: {
        color: "text-green-400",
        bgColor: "bg-green-500/20",
        label: "Low",
      },
    };
    return configs[priority] || configs.medium;
  };

  const statusConfig = getStatusConfig(status);
  const priorityConfig = getPriorityConfig(priority);
  const StatusIcon = statusConfig.icon;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 14) return "1 week ago";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const handleActionClick = (action) => {
    setShowActions(false);
    if (onAction) {
      onAction(action);
    }
  };

  return (
    <Card
      className={`group relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg
      bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm border ${statusConfig.borderColor}`}
    >
      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 ${statusConfig.bgColor} opacity-20 pointer-events-none`}
      />

      {/* Priority indicator */}
      <div className="absolute top-3 right-3">
        <div
          className={`w-2 h-2 rounded-full ${priorityConfig.bgColor} border ${priorityConfig.color}`}
        />
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <StatusIcon className={`h-4 w-4 ${statusConfig.color}`} />
              <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${statusConfig.bgColor} ${statusConfig.color} border ${statusConfig.borderColor}`}
              >
                {statusConfig.label}
              </span>
            </div>
            <CardTitle className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors duration-200 line-clamp-2">
              {title}
            </CardTitle>
            <div className="flex items-center gap-2 text-slate-300">
              <span className="font-medium">{company}</span>
            </div>
          </div>

          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-slate-700/50"
              onClick={() => setShowActions(!showActions)}
            >
              <MoreHorizontal className="h-4 w-4 text-slate-400" />
            </Button>

            {/* Action Menu */}
            {showActions && (
              <div className="absolute right-0 top-full mt-1 w-36 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-10">
                <div className="p-1">
                  <button
                    className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 rounded flex items-center gap-2"
                    onClick={() => handleActionClick("view")}
                  >
                    <Eye className="h-3 w-3" /> View Details
                  </button>
                  <button
                    className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 rounded flex items-center gap-2"
                    onClick={() => handleActionClick("edit")}
                  >
                    <Edit className="h-3 w-3" /> Edit
                  </button>
                  <button
                    className="w-full text-left px-3 py-2 text-sm text-rose-400 hover:bg-slate-700 rounded flex items-center gap-2"
                    onClick={() => handleActionClick("delete")}
                  >
                    <Trash2 className="h-3 w-3" /> Remove
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pb-4">
        {/* Location */}
        {location && (
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <MapPin className="h-3 w-3 text-slate-400" />
            <span>{location}</span>
          </div>
        )}

        {/* Salary */}
        {salary && (
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <DollarSign className="h-3 w-3 text-slate-400" />
            <span>{salary}</span>
          </div>
        )}

        {/* Status-specific information */}
        {status === "interview" && interviewDate && (
          <div className="flex items-center gap-2 p-2 bg-amber-500/10 rounded-lg border border-amber-500/30">
            <Calendar className="h-3 w-3 text-amber-400" />
            <span className="text-sm text-amber-300">
              Interview: {interviewDate}
            </span>
          </div>
        )}

        {status === "offer" && offerAmount && (
          <div className="flex items-center gap-2 p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/30">
            <Gift className="h-3 w-3 text-emerald-400" />
            <span className="text-sm text-emerald-300">
              Offer: {offerAmount}
            </span>
          </div>
        )}

        {status === "rejected" && rejectionReason && (
          <div className="flex items-start gap-2 p-2 bg-rose-500/10 rounded-lg border border-rose-500/30">
            <AlertTriangle className="h-3 w-3 text-rose-400 flex-shrink-0 mt-0.5" />
            <span className="text-xs text-rose-300">{rejectionReason}</span>
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-0 pb-4">
        <div className="flex items-center justify-between w-full text-xs">
          <div className="flex items-center gap-1 text-slate-400">
            <Clock className="h-3 w-3" />
            <span>Applied {formatDate(dateApplied)}</span>
          </div>

          {/* Quick action button based on status */}
          <Button
            size="sm"
            variant="ghost"
            className={`text-xs ${statusConfig.color} hover:${statusConfig.bgColor} transition-colors`}
            onClick={() => handleActionClick("quickAction")}
          >
            {status === "applied" && (
              <>
                <Eye className="h-3 w-3 mr-1" />
                Track
              </>
            )}
            {status === "interview" && (
              <>
                <Calendar className="h-3 w-3 mr-1" />
                Schedule
              </>
            )}
            {status === "offer" && (
              <>
                <CheckCircle className="h-3 w-3 mr-1" />
                Accept
              </>
            )}
            {status === "rejected" && (
              <>
                <ExternalLink className="h-3 w-3 mr-1" />
                Feedback
              </>
            )}
          </Button>
        </div>
      </CardFooter>

      {/* Progress indicator */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-1 ${statusConfig.bgColor} opacity-50`}
      />
    </Card>
  );
}
