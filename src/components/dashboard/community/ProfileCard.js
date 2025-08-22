import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import { Button } from "../../ui/button";
import {
  UserPlus,
  MapPin,
  MessageCircle,
  Users,
  Calendar,
  CheckCircle,
  Star,
  GraduationCap,
  Briefcase,
  Heart,
  MoreHorizontal,
  Video,
  Send,
  BookOpen,
} from "lucide-react";

export default function ProfileCard({
  id,
  name,
  goal,
  location,
  avatarUrl,
  skills = [],
  experience = "Student",
  university = "",
  year = "",
  connections = 0,
  isOnline = false,
  joinedDate = "",
  interests = [],
  studyGroup = "",
  verified = false,
}) {
  const [isConnected, setIsConnected] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [connectionCount, setConnectionCount] = useState(connections);

  const handleConnect = () => {
    if (isConnected) {
      setIsConnected(false);
      setConnectionCount((prev) => prev - 1);
    } else {
      setIsConnected(true);
      setConnectionCount((prev) => prev + 1);
    }
  };

  const handleMessage = () => {
    console.log(`Starting conversation with ${name}`);
  };

  const handleVideoCall = () => {
    console.log(`Starting video call with ${name}`);
  };

  const toggleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  const formatJoinedDate = (dateString) => {
    if (!dateString) return "Recently joined";
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "Joined yesterday";
    if (diffDays < 30) return `Joined ${diffDays} days ago`;
    if (diffDays < 365) return `Joined ${Math.floor(diffDays / 30)} months ago`;
    return `Joined ${Math.floor(diffDays / 365)} year${
      Math.floor(diffDays / 365) > 1 ? "s" : ""
    } ago`;
  };

  return (
    <Card className="bg-gradient-to-b from-gray-800 to-gray-750 border-gray-600 hover:border-green-500/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-green-500/10 transform hover:-translate-y-1 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      {/* Card Header */}
      <CardHeader className="relative p-6 text-center">
        {/* Online Status & Actions */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={toggleFavorite}
            className={`p-2 rounded-full backdrop-blur-sm border transition-all duration-300 ${
              isFavorited
                ? "bg-red-500/20 border-red-500/30 text-red-400"
                : "bg-gray-800/50 border-gray-600/50 text-gray-400 hover:text-red-400"
            }`}
          >
            <Heart className={`h-3 w-3 ${isFavorited ? "fill-current" : ""}`} />
          </button>
          <button className="p-2 rounded-full bg-gray-800/50 border border-gray-600/50 text-gray-400 hover:text-white backdrop-blur-sm transition-all duration-300">
            <MoreHorizontal className="h-3 w-3" />
          </button>
        </div>

        {/* Online Status Indicator */}
        {isOnline && (
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-400/20 text-green-300 border border-green-400/30 flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              Online
            </span>
          </div>
        )}

        {/* Profile Image */}
        <div className="relative mx-auto mb-4">
          <img
            src={
              avatarUrl ||
              `https://placehold.co/120x120/10B981/ffffff?text=${name.charAt(
                0
              )}`
            }
            alt={name}
            className="w-24 h-24 rounded-full border-4 border-gray-600 group-hover:border-green-500/50 transition-all duration-300 shadow-lg"
          />
          {verified && (
            <div className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-1.5 border-2 border-gray-800">
              <CheckCircle className="h-4 w-4 text-white" />
            </div>
          )}
          {isOnline && (
            <div className="absolute top-0 right-0 w-6 h-6 bg-green-500 rounded-full border-2 border-gray-800 animate-pulse"></div>
          )}
        </div>

        {/* Name and Goal */}
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors duration-300">
            {name}
          </h3>
          <p className="text-sm text-gray-300 font-medium min-h-[40px] flex items-center justify-center px-2">
            {goal}
          </p>
        </div>
      </CardHeader>

      {/* Card Content */}
      <CardContent className="px-6 pb-4 space-y-4">
        {/* Location & Experience */}
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <MapPin className="h-4 w-4 text-blue-400" />
            <span>{location}</span>
          </div>

          {university && (
            <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
              <GraduationCap className="h-4 w-4 text-purple-400" />
              <span>
                {university} • {year}
              </span>
            </div>
          )}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2">
            {skills.slice(0, 3).map((skill, index) => (
              <span
                key={skill}
                className={`px-3 py-1 text-xs font-medium rounded-full border transition-all duration-300 ${
                  index === 0
                    ? "bg-green-500/20 text-green-300 border-green-500/30"
                    : "bg-gray-700/50 text-gray-300 border-gray-600/50 hover:border-green-500/30"
                }`}
              >
                {skill}
              </span>
            ))}
            {skills.length > 3 && (
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-700/50 text-gray-400 border border-gray-600/50">
                +{skills.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Study Group */}
        {studyGroup && (
          <div className="flex items-center justify-center gap-2 text-sm">
            <BookOpen className="h-4 w-4 text-orange-400" />
            <span className="text-orange-300 font-medium">{studyGroup}</span>
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-700/50">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Users className="h-4 w-4 text-blue-400" />
              <span className="text-sm font-bold text-white">
                {connectionCount}
              </span>
            </div>
            <div className="text-xs text-gray-400">connections</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-bold text-green-400 mb-1">
              {experience}
            </div>
            <div className="text-xs text-gray-400">
              {formatJoinedDate(joinedDate)}
            </div>
          </div>
        </div>

        {/* Interests */}
        {interests.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs text-gray-500 text-center">Interests</p>
            <div className="flex flex-wrap justify-center gap-1">
              {interests.slice(0, 4).map((interest, index) => (
                <span
                  key={interest}
                  className={`px-3 py-1 text-xs font-medium rounded-full border transition-all duration-300 ${
                    index === 0
                      ? "bg-pink-500/20 text-pink-300 border-pink-500/30"
                      : "bg-gray-700/50 text-gray-300 border-gray-600/50 hover:border-pink-500/30"
                  }`}
                >
                  {interest}
                </span>
              ))}
              {interests.length > 4 && (
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-700/50 text-gray-400 border border-gray-600/50">
                  +{interests.length - 4}
                </span>
              )}
            </div>
          </div>
        )}
      </CardContent>

      {/* Card Footer - Actions */}
      <CardFooter className="flex justify-between items-center px-6 pb-6 pt-4 border-t border-gray-700/50">
        <Button
          onClick={handleConnect}
          variant={isConnected ? "secondary" : "default"}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm transition-all duration-300 ${
            isConnected
              ? "bg-gray-700/50 text-gray-300 hover:bg-gray-600"
              : "bg-green-500/20 text-green-300 hover:bg-green-500/30"
          }`}
        >
          <UserPlus className="h-4 w-4" />
          {isConnected ? "Connected" : "Connect"}
        </Button>

        <div className="flex gap-2">
          <Button
            onClick={handleMessage}
            className="rounded-xl px-3 py-2 bg-blue-500/20 text-blue-300 hover:bg-blue-500/30"
          >
            <MessageCircle className="h-4 w-4" />
          </Button>
          <Button
            onClick={handleVideoCall}
            className="rounded-xl px-3 py-2 bg-purple-500/20 text-purple-300 hover:bg-purple-500/30"
          >
            <Video className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
