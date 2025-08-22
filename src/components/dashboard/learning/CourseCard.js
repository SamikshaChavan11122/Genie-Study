import { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import {
  Star,
  Clock,
  Users,
  BookOpen,
  Play,
  Heart,
  Share2,
  BarChart, // New icon for level
} from "lucide-react";
import { cn } from "../../../lib/utils";

export default function CourseCard({
  title,
  instructor,
  duration,
  rating,
  imageUrl,
  category = "General",
  level = "Beginner",
  students = 0,
  price = 0,
  tags = [],
  viewMode = "grid",
}) {
  const [isFavorited, setIsFavorited] = useState(false);

  const levelConfig = {
    Beginner: {
      color: "text-emerald-400",
      bg: "bg-emerald-900/50",
      border: "border-emerald-500/30",
    },
    Intermediate: {
      color: "text-blue-400",
      bg: "bg-blue-900/50",
      border: "border-blue-500/30",
    },
    Advanced: {
      color: "text-orange-400",
      bg: "bg-orange-900/50",
      border: "border-orange-500/30",
    },
    Expert: {
      color: "text-red-400",
      bg: "bg-red-900/50",
      border: "border-red-500/30",
    },
  };

  const config = levelConfig[level];

  if (viewMode === "list") {
    return (
      <Card className="group relative overflow-hidden bg-gray-800/50 border-gray-700 hover:border-orange-500/30 transition-all duration-300 flex">
        <div className="relative w-1/3 flex-shrink-0 overflow-hidden">
          <img
            src={
              imageUrl ||
              "https://placehold.co/600x400/0f172a/FF9933?text=CodeXplores"
            }
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-2">
              <span
                className={cn(
                  "px-3 py-1 text-xs font-semibold rounded-full",
                  config.bg,
                  config.color,
                  config.border,
                  "border"
                )}
              >
                {level}
              </span>
              <div className="flex gap-2">
                <Button
                  onClick={() => setIsFavorited(!isFavorited)}
                  variant="ghost"
                  size="sm"
                  className={`h-8 w-8 p-0 rounded-full text-gray-400 hover:bg-gray-700 ${
                    isFavorited ? "text-red-500" : "hover:text-red-400"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isFavorited ? "fill-current" : ""}`}
                  />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <CardTitle className="text-xl text-white mb-2 group-hover:text-orange-400 transition-colors">
              {title}
            </CardTitle>
            <p className="text-sm text-gray-400 mb-3">By {instructor}</p>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-blue-400" />
                <span>{duration}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-emerald-400" />
                <span>{students.toLocaleString()} students</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="text-white font-medium">{rating}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-white">
                {price === 0 ? "Free" : `₹${price}`}
              </div>
              {price > 0 && (
                <div className="text-sm text-gray-500 line-through">
                  ₹{Math.floor(price * 1.5)}
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  // Grid View (default)
  return (
    <Card className="group relative overflow-hidden bg-gray-800/50 border-gray-700 hover:border-orange-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-900/20 flex flex-col">
      <CardHeader className="relative p-0">
        <div className="relative h-48 overflow-hidden">
          <img
            src={
              imageUrl ||
              "https://placehold.co/600x400/0f172a/FF9933?text=CodeXplores"
            }
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              onClick={() => setIsFavorited(!isFavorited)}
              variant="ghost"
              size="sm"
              className={`h-8 w-8 p-0 rounded-full text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm ${
                isFavorited ? "text-red-500" : "hover:text-red-400"
              }`}
            >
              <Heart
                className={`h-4 w-4 ${isFavorited ? "fill-current" : ""}`}
              />
            </Button>
          </div>
          <div className="absolute bottom-3 left-3">
            <span
              className={cn(
                "px-3 py-1 text-xs font-semibold rounded-full",
                config.bg,
                config.color,
                config.border,
                "border backdrop-blur-sm"
              )}
            >
              {level}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative p-5 flex-grow flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold text-orange-400 uppercase tracking-wider mb-2">
            {category}
          </p>
          <CardTitle className="text-lg text-white mb-2 group-hover:text-orange-300 transition-colors line-clamp-2 h-14">
            {title}
          </CardTitle>
          <p className="text-sm text-gray-400 mb-4">By {instructor}</p>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm text-gray-400">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="h-4 w-4" />
              <span>{students.toLocaleString()}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Star className="h-5 w-5 text-yellow-400 fill-current" />
              <span className="text-white font-bold">{rating}</span>
              <span className="text-gray-500 text-xs">
                ({Math.floor(students * 0.7)}+)
              </span>
            </div>
            <div className="text-2xl font-bold text-white">
              {price === 0 ? "Free" : `₹${price}`}
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="relative p-5 pt-0">
        <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold hover:from-orange-600 hover:to-amber-600 shadow-lg shadow-orange-500/20 transform group-hover:scale-105 transition-transform duration-300">
          <Play className="h-4 w-4 mr-2" />
          Enroll Now
        </Button>
      </CardFooter>
    </Card>
  );
}
