"use client";

import { useState, useEffect, useRef } from "react";
import ChatMessage from "../../../../components/dashboard/ai/ChatMessage";
import { Input } from "../../../../components/ui/input";
import { Button } from "../../../../components/ui/button";
import {
  Send,
  Mic,
  Loader2,
  RefreshCw,
  Menu,
  Plus,
  MessageSquare,
  Settings,
  User,
  LogOut,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";

// Initial welcome message from the AI assistant
const INITIAL_MESSAGES = [
  {
    id: 1,
    role: "assistant",
    content:
      "Hello Priya! I'm your AI Career Coach. Ask me anything about careers, skills, or interview preparation. I'm here to help you navigate your professional journey!",
    timestamp: new Date().toISOString(),
  },
];

// Constants for better maintainability
const MAX_MESSAGE_LENGTH = 1000;
const API_ENDPOINT = "/api/ai/chat";
const ERROR_MESSAGES = {
  network:
    "Sorry, I'm having trouble connecting. Please check your internet connection and try again.",
  generic: "An unexpected error occurred. Please try again in a moment.",
  validation: "Please enter a valid message (1-1000 characters).",
};

export default function ChatWithAiPage() {
  // State management
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatHistory, setChatHistory] = useState([
    { id: 1, title: "Career Planning Discussion", timestamp: "2024-08-15" },
    { id: 2, title: "Interview Preparation", timestamp: "2024-08-14" },
    { id: 3, title: "Skill Development", timestamp: "2024-08-13" },
  ]);

  // Refs
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input on component mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  /**
   * Smoothly scrolls to the bottom of the chat container
   */
  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  /**
   * Validates the user input
   * @param {string} message - The message to validate
   * @returns {boolean} - Whether the message is valid
   */
  const validateMessage = (message) => {
    const trimmed = message.trim();
    return trimmed.length > 0 && trimmed.length <= MAX_MESSAGE_LENGTH;
  };

  /**
   * Generates a unique ID for messages
   * @returns {string} - Unique message ID
   */
  const generateMessageId = () => {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  /**
   * Handles sending a message to the AI
   * @param {Event} e - Form submit event
   */
  const handleSendMessage = async (e) => {
    e.preventDefault();

    // Early validation
    if (!validateMessage(input) || isLoading) {
      if (!validateMessage(input)) {
        setError(ERROR_MESSAGES.validation);
        setTimeout(() => setError(null), 3000);
      }
      return;
    }

    const trimmedInput = input.trim();
    const userMessage = {
      id: generateMessageId(),
      role: "user",
      content: trimmedInput,
      timestamp: new Date().toISOString(),
    };

    // Update UI immediately
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: newMessages.map(({ id, timestamp, ...msg }) => msg),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (!data.reply) {
        throw new Error("Invalid response format");
      }

      const aiMessage = {
        id: generateMessageId(),
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("AI Chat Error:", error);

      const errorMessage = {
        id: generateMessageId(),
        role: "assistant",
        content: error.message.includes("fetch")
          ? ERROR_MESSAGES.network
          : ERROR_MESSAGES.generic,
        timestamp: new Date().toISOString(),
        isError: true,
      };

      setMessages((prev) => [...prev, errorMessage]);
      setError("Failed to get response from AI. Please try again.");
    } finally {
      setIsLoading(false);
      // Refocus input for better UX
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  /**
   * Handles creating a new chat
   */
  const handleNewChat = () => {
    setMessages(INITIAL_MESSAGES);
    setError(null);
    inputRef.current?.focus();
  };

  /**
   * Toggles sidebar visibility
   */
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  /**
   * Handles input change with character limit
   * @param {Event} e - Input change event
   */
  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value.length <= MAX_MESSAGE_LENGTH) {
      setInput(value);
      setError(null);
    }
  };

  /**
   * Handles key press events for better UX
   * @param {KeyboardEvent} e - Keyboard event
   */
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !isLoading) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  return (
    <div className="h-screen w-full flex bg-gray-900">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } transition-all duration-300 overflow-hidden bg-gray-800 border-r border-gray-700 flex flex-col`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-700">
          <button
            onClick={handleNewChat}
            className="w-full flex items-center gap-3 p-3 bg-gradient-to-r from-[#FF9933] to-[#FFB866] text-gray-900 rounded-xl hover:from-[#FFB866] hover:to-[#FF9933] transition-all duration-200 font-medium"
          >
            <Plus className="h-4 w-4" />
            New Chat
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-sm font-medium text-gray-400 mb-3">
            Recent Chats
          </h3>
          <div className="space-y-2">
            {chatHistory.map((chat) => (
              <button
                key={chat.id}
                className="w-full text-left p-3 rounded-lg hover:bg-gray-700 transition-colors duration-200 group"
              >
                <div className="flex items-start gap-2">
                  <MessageSquare className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-gray-300 truncate group-hover:text-white">
                      {chat.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {chat.timestamp}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-700">
          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors duration-200">
              <Settings className="h-4 w-4" />
              <span className="text-sm">Settings</span>
            </button>
            <button className="w-full flex items-center gap-3 p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors duration-200">
              <User className="h-4 w-4" />
              <span className="text-sm">Profile</span>
            </button>
            <button className="w-full flex items-center gap-3 p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors duration-200">
              <LogOut className="h-4 w-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="h-16 border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleSidebar}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors duration-200"
            >
              <Menu className="h-5 w-5 text-gray-400" />
            </button>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-[#FF9933] to-[#FFB866] bg-clip-text text-transparent">
                AI Career Coach
              </h1>
              <p className="text-sm text-gray-400">
                Your personal guide to career success
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleNewChat}
              className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg transition-colors duration-200"
              disabled={isLoading}
            >
              <RefreshCw className="h-4 w-4" />
              Clear Chat
            </button>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Messages */}
          <div
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-gray-900/50 to-gray-800/50"
          >
            <div className="max-w-4xl mx-auto space-y-6">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  role={message.role}
                  content={message.content}
                  timestamp={message.timestamp}
                  isError={message.isError}
                />
              ))}

              {/* Loading indicator */}
              {isLoading && (
                <div className="flex items-start gap-4 justify-start animate-fade-in">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#FF9933] to-[#FFB866] text-gray-900 shadow-lg">
                    <Loader2 className="h-5 w-5 animate-spin" />
                  </div>
                  <div className="bg-gray-700 rounded-xl rounded-bl-none px-4 py-3 shadow-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-700 bg-gray-800/50 backdrop-blur-sm p-6">
            <div className="max-w-4xl mx-auto">
              {/* Error display */}
              {error && (
                <div className="w-full mb-4 p-3 bg-red-900/20 border border-red-700 rounded-lg text-red-300 text-sm">
                  {error}
                </div>
              )}

              {/* Input form */}
              <form
                onSubmit={handleSendMessage}
                className="flex w-full items-end space-x-3"
              >
                <div className="flex-1 relative">
                  <Input
                    ref={inputRef}
                    id="message"
                    placeholder="Ask about careers, skills, interviews, or professional development..."
                    className="flex-1 bg-gray-700/50 border-gray-600 placeholder-gray-400 text-white pr-12 py-3 rounded-xl focus:ring-2 focus:ring-[#FF9933] focus:border-transparent transition-all duration-200"
                    autoComplete="off"
                    value={input}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                    disabled={isLoading}
                    maxLength={MAX_MESSAGE_LENGTH}
                  />
                  {/* Character counter */}
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-500">
                    {input.length}/{MAX_MESSAGE_LENGTH}
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="bg-gradient-to-r from-[#FF9933] to-[#FFB866] hover:from-[#FFB866] hover:to-[#FF9933] text-black font-medium px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:transform-none"
                  disabled={isLoading || !validateMessage(input)}
                >
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Send className="h-5 w-5" />
                  )}
                  <span className="sr-only">Send message</span>
                </Button>

                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  className="border-gray-600 hover:bg-gray-700 text-gray-300 px-4 py-3 rounded-xl transition-all duration-200 hover:scale-105"
                  disabled={isLoading}
                  title="Voice input (coming soon)"
                >
                  <Mic className="h-5 w-5" />
                  <span className="sr-only">Use Voice Input</span>
                </Button>
              </form>

              {/* Helper text */}
              <div className="w-full mt-2 text-xs text-gray-500 text-center">
                Press Enter to send • Shift+Enter for new line
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
