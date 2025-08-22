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
  ThumbsUp,
  MessageSquare,
  Share2,
  Bookmark,
  MoreHorizontal,
  Clock,
  Eye,
} from "lucide-react";

export default function ForumPostCard({
  id,
  author,
  title,
  content,
  tags,
  likes,
  comments,
  timeAgo,
  avatarUrl,
}) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  return (
    <Card className="bg-gradient-to-br from-gray-800 to-gray-850 border border-gray-700 hover:border-[#FF9933]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#FF9933]/10 group">
      <CardHeader className="flex-row items-start gap-4 p-6 pb-4">
        <div className="relative">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-600 ring-2 ring-gray-600 group-hover:ring-[#FF9933]/30 transition-all">
            <img
              src={avatarUrl}
              alt={`${author}'s avatar`}
              className="h-12 w-12 rounded-full object-cover"
              onError={(e) => {
                e.target.src = `https://placehold.co/48x48/374151/ffffff?text=${author.charAt(
                  0
                )}`;
              }}
            />
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-800"></div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <CardTitle className="text-xl font-semibold text-white mb-1 line-clamp-2 group-hover:text-[#FF9933] transition-colors">
                {title}
              </CardTitle>
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                <span className="font-medium text-gray-300">{author}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{timeAgo}</span>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white hover:bg-gray-700 rounded-full h-8 w-8 p-0"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-6 pb-4">
        <p className="text-gray-300 text-sm leading-relaxed mb-4 line-clamp-2">
          {content}
        </p>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium bg-gray-700/50 hover:bg-[#FF9933]/20 text-gray-300 hover:text-[#FF9933] rounded-full border border-gray-600 hover:border-[#FF9933]/30 transition-all cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>
      </CardContent>

      <CardFooter className="px-6 py-4 bg-gray-800/30 border-t border-gray-700/50">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-6">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 text-sm transition-all hover:scale-105 ${
                isLiked
                  ? "text-[#FF9933]"
                  : "text-gray-400 hover:text-[#FF9933]"
              }`}
            >
              <ThumbsUp
                className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`}
              />
              <span className="font-medium">{likeCount}</span>
            </button>

            <div className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">
              <MessageSquare className="h-4 w-4" />
              <span className="font-medium">{comments}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Eye className="h-4 w-4" />
              <span className="font-medium">
                {Math.floor(Math.random() * 100) + 50}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleBookmark}
              className={`p-2 rounded-full transition-all hover:scale-110 ${
                isBookmarked
                  ? "text-[#FF9933] bg-[#FF9933]/10"
                  : "text-gray-400 hover:text-[#FF9933] hover:bg-gray-700"
              }`}
            >
              <Bookmark
                className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`}
              />
            </button>

            <button className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 transition-all hover:scale-110">
              <Share2 className="h-4 w-4" />
            </button>

            <Button
              variant="outline"
              size="sm"
              className="border-gray-600 hover:border-[#FF9933] hover:bg-[#FF9933]/10 hover:text-[#FF9933] text-gray-300 px-4 py-2 ml-2 transition-all hover:scale-105"
            >
              View Discussion
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
