"use client";
import { useState } from "react";
import ForumPostCard from "../../../../components/dashboard/community/ForumPostCard";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";
import { Search, PlusCircle, Filter, TrendingUp } from "lucide-react";

// Sample data for forum posts
const posts = [
  {
    id: 1,
    author: "Amit Sharma",
    title: "Best resources for learning System Design?",
    content:
      "I'm preparing for senior engineer interviews and need comprehensive system design resources. What worked best for you?",
    tags: ["System Design", "Interview Prep"],
    likes: 15,
    comments: 8,
    timeAgo: "2 hours ago",
    avatarUrl: "https://placehold.co/40x40/1e293b/ffffff?text=A",
  },
  {
    id: 2,
    author: "Priya Patel",
    title: "How to prepare for frontend interviews at MAANG companies?",
    content:
      "Looking for specific advice on React, JavaScript fundamentals, and coding challenges for big tech interviews.",
    tags: ["Frontend", "React", "Interviews"],
    likes: 22,
    comments: 12,
    timeAgo: "4 hours ago",
    avatarUrl: "https://placehold.co/40x40/FF9933/000000?text=P",
  },
  {
    id: 3,
    author: "Raj Verma",
    title: "New study group forming: Machine Learning Basics",
    content:
      "Starting a weekly ML study group. We'll cover fundamentals, algorithms, and practical implementations.",
    tags: ["Machine Learning", "Study Group"],
    likes: 8,
    comments: 4,
    timeAgo: "6 hours ago",
    avatarUrl: "https://placehold.co/40x40/1e293b/ffffff?text=R",
  },
  {
    id: 4,
    author: "Sneha Kumar",
    title: "Docker vs Kubernetes: When to use what?",
    content:
      "Can someone explain the practical differences and use cases for Docker containers vs Kubernetes orchestration?",
    tags: ["DevOps", "Docker", "Kubernetes"],
    likes: 18,
    comments: 6,
    timeAgo: "8 hours ago",
    avatarUrl: "https://placehold.co/40x40/10B981/ffffff?text=S",
  },
];

const popularTags = [
  "System Design",
  "React",
  "JavaScript",
  "Python",
  "Machine Learning",
  "DevOps",
  "Interview Prep",
  "Career Advice",
  "Study Group",
];

export default function DiscussionForumsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag === "" || post.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header Section */}
      <div className="sticky top-0 bg-gray-900/95 backdrop-blur-sm border-b border-gray-700 pb-6 mb-8 z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Discussion Forums
              </h1>
              <TrendingUp className="h-6 w-6 text-[#FF9933]" />
            </div>
            <p className="text-gray-400 text-lg">
              Ask questions, share knowledge, and connect with the community.
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>{posts.length} active discussions</span>
              <span>•</span>
              <span>Join the conversation</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search discussions, topics, or users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-800/50 border-gray-600 focus:border-[#FF9933] focus:ring-1 focus:ring-[#FF9933] rounded-lg transition-all"
              />
            </div>
            <Button className="bg-gradient-to-r from-[#FF9933] to-[#FFB866] hover:from-[#FFB866] hover:to-[#FF9933] text-black font-medium px-6 py-2 rounded-lg transition-all transform hover:scale-105 shadow-lg">
              <PlusCircle className="h-4 w-4 mr-2" />
              Create Post
            </Button>
          </div>
        </div>

        {/* Tags Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <span className="text-sm text-gray-400 mr-2">Filter by tags:</span>
          <button
            onClick={() => setSelectedTag("")}
            className={`px-3 py-1 text-xs rounded-full transition-all ${
              selectedTag === ""
                ? "bg-[#FF9933] text-black"
                : "bg-gray-700 hover:bg-gray-600 text-gray-300"
            }`}
          >
            All
          </button>
          {popularTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1 text-xs rounded-full transition-all ${
                selectedTag === tag
                  ? "bg-[#FF9933] text-black"
                  : "bg-gray-700 hover:bg-gray-600 text-gray-300"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Posts Section */}
      <div className="space-y-6">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => <ForumPostCard key={post.id} {...post} />)
        ) : (
          <div className="text-center py-12">
            <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
              <Search className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-gray-300 mb-2">
                No discussions found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search terms or filters
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Load More Button */}
      {filteredPosts.length > 0 && (
        <div className="text-center mt-12">
          <Button
            variant="outline"
            className="border-gray-600 hover:bg-gray-800 text-gray-300 px-8 py-2 rounded-lg transition-all"
          >
            Load More Discussions
          </Button>
        </div>
      )}
    </div>
  );
}
