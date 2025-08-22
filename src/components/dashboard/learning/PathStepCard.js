import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import {
  CheckCircle,
  CircleDashed,
  Lock,
  Clock,
  Play,
  RotateCcw,
} from "lucide-react";
import { cn } from "../../../lib/utils";

export default function PathStepCard({
  title,
  description,
  status,
  duration,
  isLast = false,
}) {
  const statusConfig = {
    complete: {
      icon: CheckCircle,
      borderColor: "border-emerald-400",
      iconColor: "text-emerald-400",
      bgColor: "bg-emerald-400/10",
      buttonText: "Review Module",
      buttonIcon: RotateCcw,
      buttonClass:
        "bg-emerald-500/20 text-emerald-400 border-emerald-400/30 hover:bg-emerald-500/30 hover:border-emerald-400/50",
      cardBorder: "border-emerald-500/20",
      glowEffect: "shadow-emerald-500/20",
    },
    progress: {
      icon: CircleDashed,
      borderColor: "border-orange-400",
      iconColor: "text-orange-400",
      bgColor: "bg-orange-400/10",
      buttonText: "Continue Learning",
      buttonIcon: Play,
      buttonClass:
        "bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/25",
      cardBorder: "border-orange-500/30",
      glowEffect: "shadow-orange-500/30",
    },
    locked: {
      icon: Lock,
      borderColor: "border-slate-600",
      iconColor: "text-slate-500",
      bgColor: "bg-slate-600/10",
      buttonText: "Locked",
      buttonIcon: Lock,
      buttonClass:
        "bg-slate-700/50 text-slate-400 border-slate-600/50 cursor-not-allowed",
      cardBorder: "border-slate-700/50",
      glowEffect: "",
    },
  };

  const config = statusConfig[status];

  return (
    <div className="relative flex items-start group">
      {/* Timeline node */}
      <div className="relative z-10 flex-shrink-0">
        <div
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-full border-4 transition-all duration-300 group-hover:scale-110",
            config.borderColor,
            config.bgColor,
            config.glowEffect && "shadow-xl"
          )}
          style={{
            background:
              status === "progress"
                ? "radial-gradient(circle, rgba(251, 146, 60, 0.2) 0%, rgba(245, 101, 101, 0.1) 100%)"
                : undefined,
          }}
        >
          <config.icon
            className={cn(
              "h-7 w-7 transition-all duration-300",
              config.iconColor
            )}
          />
        </div>

        {/* Connector line */}
        {!isLast && (
          <div className="absolute left-1/2 top-14 h-16 w-0.5 -translate-x-px bg-gradient-to-b from-slate-600 to-slate-700/50"></div>
        )}
      </div>

      {/* Card content */}
      <Card
        className={cn(
          "ml-8 flex-1 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl",
          config.cardBorder,
          config.glowEffect && "hover:shadow-2xl"
        )}
      >
        <CardHeader>
          <CardTitle className="text-xl text-white group-hover:text-white/90 transition-colors">
            {title}
          </CardTitle>
          <CardDescription className="text-slate-400 leading-relaxed">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Clock className="h-4 w-4" />
            <span>Est. Duration: {duration}</span>
          </div>

          <Button
            className={cn(
              "inline-flex items-center gap-2 font-semibold transition-all duration-200",
              config.buttonClass
            )}
            disabled={status === "locked"}
          >
            <config.buttonIcon className="h-4 w-4" />
            {config.buttonText}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
