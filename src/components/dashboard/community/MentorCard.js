import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import { Button } from "../../ui/button";
import {
  Users,
  BookOpen,
  Globe,
  Heart,
  Share2,
  CheckCircle,
  Video,
} from "lucide-react";

export default function StudyRoomCard({ room }) {
  const {
    title,
    subject,
    host,
    participants,
    maxParticipants,
    status,
    language,
    tags,
    hasAiTutor,
  } = room;

  const [isFavorited, setIsFavorited] = useState(false);

  const statusColors = {
    Live: "text-green-400 bg-green-400/20 border-green-400/30",
    "Starting Soon": "text-orange-400 bg-orange-400/20 border-orange-400/30",
  };

  const handleJoinRoom = () => {
    console.log(`Joining room: ${title}`);
  };

  const toggleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  const handleShare = (e) => {
    e.stopPropagation();
    navigator.share?.({
      title: `Join my study session: ${title}`,
      text: `Let's study ${subject} together in this StudyGenie room!`,
      url: window.location.href,
    });
  };

  const isLive = status === "Live";

  return (
    <Card className="bg-gradient-to-b from-gray-800 to-gray-750 border-gray-600 hover:border-blue-500/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-blue-500/10 transform hover:-translate-y-1 flex flex-col">
      {/* Card Header */}
      <CardHeader className="relative p-6">
        {/* Favorite and Share buttons */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={toggleFavorite}
            className={`p-2 rounded-full backdrop-blur-sm border transition-all duration-300 ${
              isFavorited
                ? "bg-red-500/20 border-red-500/30 text-red-400"
                : "bg-gray-800/50 border-gray-600/50 text-gray-400 hover:text-red-400"
            }`}
          >
            <Heart className={`h-4 w-4 ${isFavorited ? "fill-current" : ""}`} />
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-full bg-gray-800/50 border border-gray-600/50 text-gray-400 hover:text-blue-400 backdrop-blur-sm transition-all duration-300"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>

        {/* Room Status */}
        <div className="absolute top-4 left-4">
          <span
            className={`px-3 py-1 text-xs font-medium rounded-full border ${
              statusColors[status] || ""
            }`}
          >
            {status}
          </span>
        </div>

        {/* Room Title and Host */}
        <div className="space-y-2 mt-8">
          <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
            {title}
          </h3>
          <p className="text-sm text-gray-400">Hosted by {host}</p>
        </div>
      </CardHeader>

      {/* Card Content */}
      <CardContent className="px-6 pb-4 space-y-4 flex-grow">
        {/* Subject and Language */}
        <div className="flex items-center justify-between text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-blue-400" />
            <span>{subject}</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-teal-400" />
            <span>{language}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 3).map((tag, index) => (
            <span
              key={tag}
              className={`px-3 py-1 text-xs font-medium rounded-full border ${
                index === 0
                  ? "bg-blue-500/20 text-blue-300 border-blue-500/30"
                  : "bg-gray-700/50 text-gray-300 border-gray-600/50"
              }`}
            >
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-700/50 text-gray-400 border border-gray-600/50">
              +{tags.length - 3} more
            </span>
          )}
        </div>

        {/* Stats Row */}
        <div className="pt-4 border-t border-gray-700/50 flex justify-between items-center">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Users className="h-4 w-4 text-green-400" />
              <span className="text-sm font-bold text-white">
                {participants} / {maxParticipants}
              </span>
            </div>
            <div className="text-xs text-gray-400">participants</div>
          </div>
          {hasAiTutor && (
            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <CheckCircle className="h-4 w-4 text-blue-400" />
                <span className="text-sm font-bold text-white">AI Tutor</span>
              </div>
              <div className="text-xs text-gray-400">enabled</div>
            </div>
          )}
        </div>
      </CardContent>

      {/* Card Footer with Actions */}
      <CardFooter className="p-6 pt-0">
        <Button
          onClick={handleJoinRoom}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] h-11"
        >
          <Video className="h-4 w-4 mr-2" />
          {isLive ? "Join Live Room" : "View Details"}
        </Button>
      </CardFooter>
    </Card>
  );
}