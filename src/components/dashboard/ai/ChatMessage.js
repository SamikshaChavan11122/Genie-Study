import { Bot, User, AlertCircle } from "lucide-react";
import { cn } from "../../../lib/utils";

/**
 * Formats a timestamp to a readable time string
 * @param {string} timestamp - ISO timestamp string
 * @returns {string} - Formatted time string
 */
const formatTime = (timestamp) => {
  if (!timestamp) return "";

  try {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));

    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
};

/**
 * Renders text content with basic formatting support
 * @param {string} content - The text content to render
 * @returns {JSX.Element} - Formatted content
 */
const FormattedContent = ({ content }) => {
  if (!content) return null;

  // Split content by line breaks and handle basic formatting
  const lines = content.split("\n");

  return (
    <div className="space-y-2">
      {lines.map((line, index) => {
        if (!line.trim()) return <br key={index} />;

        return (
          <p key={index} className="leading-relaxed">
            {line}
          </p>
        );
      })}
    </div>
  );
};

/**
 * ChatMessage component for displaying individual chat messages
 * @param {Object} props - Component props
 * @param {string} props.role - Message role ('user' or 'assistant')
 * @param {string} props.content - Message content
 * @param {string} [props.timestamp] - Message timestamp
 * @param {boolean} [props.isError] - Whether this is an error message
 * @returns {JSX.Element} - ChatMessage component
 */
export default function ChatMessage({
  role,
  content,
  timestamp,
  isError = false,
}) {
  const isUser = role === "user";
  const isAssistant = role === "assistant";

  // Don't render if no content
  if (!content?.trim()) return null;

  return (
    <div
      className={cn(
        "flex items-start gap-4 animate-fade-in",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {/* Assistant Avatar */}
      {isAssistant && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#FF9933] to-[#FFB866] text-gray-900 shadow-lg ring-2 ring-[#FF9933]/20">
          {isError ? (
            <AlertCircle className="h-5 w-5" />
          ) : (
            <Bot className="h-5 w-5" />
          )}
        </div>
      )}

      {/* Message Content */}
      <div
        className={cn(
          "flex flex-col gap-1 max-w-[85%] lg:max-w-[75%] min-w-[120px]",
          isUser ? "items-end" : "items-start"
        )}
      >
        {/* Message Bubble */}
        <div
          className={cn(
            "rounded-2xl px-5 py-4 text-sm shadow-lg transition-all duration-200 hover:shadow-xl",
            isUser
              ? "bg-gradient-to-r from-[#FF9933] to-[#FFB866] text-gray-900 rounded-br-sm font-medium"
              : isError
              ? "bg-red-900/20 border border-red-700 text-red-300 rounded-bl-sm"
              : "bg-gray-700/90 backdrop-blur-sm text-white rounded-bl-sm border border-gray-600/30"
          )}
        >
          <FormattedContent content={content} />
        </div>

        {/* Timestamp */}
        {timestamp && (
          <div
            className={cn(
              "text-xs text-gray-500 px-1",
              isUser ? "text-right" : "text-left"
            )}
          >
            {formatTime(timestamp)}
          </div>
        )}
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-gray-600 to-gray-700 text-gray-200 shadow-lg ring-2 ring-gray-600/20">
          <User className="h-5 w-5" />
        </div>
      )}
    </div>
  );
}

// Add CSS for fade-in animation (you might want to add this to your global CSS)
/* 
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out forwards;
}
*/
