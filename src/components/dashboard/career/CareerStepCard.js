import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import { CheckCircle, CircleDashed, Lock } from "lucide-react";
import { cn } from "../../../lib/utils";

export default function CareerStepCard({
  title,
  description,
  status,
  duration,
  isLast = false,
}) {
  const statusConfig = {
    complete: {
      icon: CheckCircle,
      borderColor: "border-green-500",
      iconColor: "text-green-500",
    },
    progress: {
      icon: CircleDashed,
      borderColor: "border-[#FF9933]",
      iconColor: "text-[#FF9933]",
    },
    planned: {
      icon: Lock,
      borderColor: "border-gray-600",
      iconColor: "text-gray-500",
    },
  };

  const config = statusConfig[status];

  return (
    <div className="relative pl-16">
      {/* Status Icon */}
      <div
        className={cn(
          "absolute left-0 top-0 flex h-16 w-16 items-center justify-center rounded-full bg-gray-800 border-2",
          config.borderColor
        )}
      >
        <config.icon className={cn("h-8 w-8", config.iconColor)} />
      </div>

      {/* Vertical Connector Line */}
      {!isLast && (
        <div className="absolute left-[31px] top-16 h-full w-0.5 bg-gray-700"></div>
      )}

      <Card className="bg-gray-800 border-gray-700 ml-4">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>{title}</CardTitle>
              <CardDescription className="mt-1">{description}</CardDescription>
            </div>
            <span className="text-xs text-gray-400 whitespace-nowrap">
              Est: {duration}
            </span>
          </div>
        </CardHeader>
      </Card>
    </div>
  );
}
