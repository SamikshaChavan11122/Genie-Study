"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Settings,
  BookOpen,
  Briefcase,
  BarChart3,
  Bot,
  Trophy,
  Network,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Circle,
} from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../ui/tooltip";
import { Button } from "../../ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../ui/collapsible";
import { cn } from "../../../lib/utils";

// =======================================================================
// CONFIGURATION & DATA
// This data is preserved exactly from your original code.
// In a real app, this would move to a separate file (e.g., `lib/nav-config.js`).
// =======================================================================

const navItems = [
  {
    href: "/dashboard",
    icon: Home,
    label: "Dashboard",
    badge: "2",
  },
  {
    label: "Upload Center",
    icon: Briefcase,
    subItems: [
      { href: "/dashboard/career/explore", label: "Upload Content" },
      // { href: "/dashboard/career/path", label: "My Career Path" },
      { href: "/dashboard/career/insights", label: "Digital Notes" },
      { href: "/dashboard/career/c", label: "Generate Content" },
    ],
  },
  {
    label: "Learning Center",
    icon: BookOpen,
    badge: "New",
    subItems: [
      { href: "/dashboard/learning/path", label: "My Learning Path" },
      { href: "/dashboard/learning/assessment", label: "Skill Assessment" },
      { href: "/dashboard/learning/library", label: "Course Library" },
      { href: "/dashboard/learning/challenges", label: "Daily Challenges" },
    ],
  },
  {
    label: "Opportunities",
    icon: Trophy,
    subItems: [
      { href: "/dashboard/opportunities/search", label: "Job Search" },
      {
        href: "/dashboard/opportunities/applications",
        label: "My Applications",
      },
      {
        href: "/dashboard/opportunities/prep",
        label: "Hackathon & other Competitions",
      },
      { href: "/dashboard/opportunities/resume", label: "Resume Builder" },
    ],
  },
  {
    label: "Community",
    icon: Network,
    subItems: [
      { href: "/dashboard/community/mentor", label: "Find Mentor" },
      {
        href: "/dashboard/community/network",
        label: "Peer Network",
      },
      { href: "/dashboard/community/forums", label: "Discussion Forums" },
    ],
  },
  {
    label: "My Progress",
    icon: BarChart3,
    subItems: [
      { href: "/dashboard/progress/tracker", label: "Skill Tracker" },
      {
        href: "/dashboard/progress/achievements",
        label: "Achievements",
      },
      { href: "/dashboard/progress/timeline", label: "Career Timeline" },
    ],
  },
  {
    label: "AI Assistant",
    icon: Bot,
    badge: "Pro",
    subItems: [
      { href: "/dashboard/ai-assistant/chat", label: "Chat with AI" },
      {
        href: "/dashboard/ai-assistant/commands",
        label: "Voice Commands",
      },
      // {
      //   href: "/dashboard/ai-assistant/counseling",
      //   label: "Career Counseling",
      // },
    ],
  },
];

const bottomNavItems = [
  {
    href: "/dashboard/settings",
    icon: Settings,
    label: "Settings",
  },
];

// =======================================================================
// STYLING FIX: INSTRUCTIONS
// The original code injected styles directly, which causes UI bugs and is not recommended.
// Please make the following changes in your project files for animations and scrollbars to work correctly:
//
// 1. In `tailwind.config.js`, add the `fade-in` animation:
/*
  // tailwind.config.js
  theme: {
    extend: {
      keyframes: {
        "fade-in": {
          "from": { opacity: 0, transform: "translateY(-5px)" },
          "to": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out",
      },
    },
  },
*/
//
// 2. In your global CSS file (e.g., `app/globals.css`), add scrollbar styles:
/*
  // app/globals.css
  .scrollbar-thin::-webkit-scrollbar {
    width: 4px;
  }
  .scrollbar-thumb-gray-600::-webkit-scrollbar-thumb {
    background-color: #4B5563;
    border-radius: 2px;
  }
  .scrollbar-track-transparent::-webkit-scrollbar-track {
    background: transparent;
  }
*/
// =======================================================================

// A clean, reusable component for rendering badges.
const Badge = ({ badge }) => {
  if (!badge) return null;
  return (
    <div
      className={cn(
        "ml-auto text-xs px-2 py-0.5 rounded-full font-semibold",
        badge === "New" &&
          "bg-green-500/20 text-green-400 border border-green-500/30",
        badge === "Pro" &&
          "bg-[#FF9933]/20 text-[#FF9933] border border-[#FF9933]/30",
        // This handles the numeric badge "2" from the Dashboard item
        !isNaN(Number(badge)) && "bg-gray-600/30 text-gray-300"
      )}
    >
      {badge}
    </div>
  );
};

// Memoized for performance: This component will only re-render if its props change.
const SidebarItem = React.memo(({ item, pathname, isCollapsed, index = 0 }) => {
  const isActive = item.href && pathname === item.href;

  const itemContent = (
    <>
      <item.icon
        className={cn(
          "transition-all duration-200",
          isCollapsed ? "h-5 w-5" : "h-4 w-4",
          isActive && "scale-110"
        )}
      />
      {!isCollapsed && (
        <>
          <span className="ml-3 font-medium truncate">{item.label}</span>
          <Badge badge={item.badge} />
        </>
      )}
      {/* Active indicator for expanded sidebar */}
      {isActive && !isCollapsed && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-[#FF9933] to-[#FF7700] rounded-l-full"></div>
      )}
    </>
  );

  if (isCollapsed) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>
          <Link
            href={item.href || "#"}
            className={cn(
              "group relative flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 mb-1",
              "hover:scale-105 hover:shadow-lg",
              isActive
                ? "bg-gradient-to-br from-[#FF9933] to-[#FF7700] text-gray-900 shadow-lg shadow-[#FF9933]/30"
                : "text-gray-400 hover:text-white hover:bg-gray-700/50 hover:shadow-[#FF9933]/20"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {itemContent}
          </Link>
        </TooltipTrigger>
        <TooltipContent
          side="right"
          className="bg-gray-800/95 backdrop-blur-xl border-gray-700/50 text-white shadow-xl"
        >
          {item.label}
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Link
      href={item.href || "#"}
      className={cn(
        "group relative flex items-center rounded-xl px-3 py-3 transition-all duration-300 mb-1",
        "hover:translate-x-1 hover:shadow-lg",
        isActive
          ? "bg-gradient-to-r from-[#FF9933]/20 via-[#FF9933]/10 to-transparent text-white shadow-lg shadow-[#FF9933]/10 border border-[#FF9933]/30"
          : "text-gray-400 hover:text-white hover:bg-gray-700/30 hover:shadow-[#FF9933]/10"
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {itemContent}
    </Link>
  );
});
SidebarItem.displayName = "SidebarItem";

// Memoized for performance: This component will only re-render if its props change.
const SidebarCollapsibleItem = React.memo(
  ({ item, pathname, isCollapsed, index = 0 }) => {
    const isActive =
      item.subItems &&
      item.subItems.some((subItem) => pathname.startsWith(subItem.href));

    // When collapsed, a collapsible item behaves like a regular SidebarItem,
    // linking to its first sub-item for consistent UX.
    if (isCollapsed) {
      return (
        <SidebarItem
          item={{ ...item, href: item.subItems?.[0]?.href }}
          pathname={pathname}
          isCollapsed={isCollapsed}
          index={index}
        />
      );
    }

    return (
      <Collapsible defaultOpen={isActive} className="mb-1">
        <CollapsibleTrigger
          className={cn(
            "group flex items-center justify-between w-full rounded-xl px-3 py-3 transition-all duration-300",
            "hover:translate-x-1 hover:shadow-lg",
            isActive
              ? "bg-gradient-to-r from-[#FF9933]/20 via-[#FF9933]/10 to-transparent text-white shadow-lg shadow-[#FF9933]/10 border border-[#FF9933]/30"
              : "text-gray-400 hover:text-white hover:bg-gray-700/30 hover:shadow-[#FF9933]/10"
          )}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-center gap-3">
            <item.icon className="h-4 w-4 transition-all duration-200 group-hover:scale-110" />
            <span className="font-medium truncate">{item.label}</span>
            <Badge badge={item.badge} />
          </div>
          <ChevronDown className="h-4 w-4 transition-transform duration-300 data-[state=open]:rotate-180" />
        </CollapsibleTrigger>
        <CollapsibleContent className="pl-4 py-2 space-y-1 animate-fade-in">
          {item.subItems?.map((subItem, subIndex) => {
            const isSubActive = pathname === subItem.href;
            return (
              <Link
                key={subItem.label}
                href={subItem.href}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-300",
                  "hover:translate-x-1",
                  isSubActive
                    ? "bg-gradient-to-r from-[#FF9933]/30 to-[#FF9933]/10 text-white"
                    : "text-gray-400 hover:bg-gray-700/40 hover:text-white"
                )}
                style={{
                  animationDelay: `${index * 50 + subIndex * 25}ms`,
                }}
              >
                <Circle
                  className={cn(
                    "h-2 w-2 transition-all duration-200",
                    isSubActive
                      ? "fill-[#FF9933] text-[#FF9933]"
                      : "fill-gray-600 text-gray-600 group-hover:fill-gray-400 group-hover:text-gray-400"
                  )}
                />
                <span className="font-medium truncate">{subItem.label}</span>
              </Link>
            );
          })}
        </CollapsibleContent>
      </Collapsible>
    );
  }
);
SidebarCollapsibleItem.displayName = "SidebarCollapsibleItem";

export default function Sidebar({ isCollapsed, toggleSidebar }) {
  const pathname = usePathname();

  return (
    <TooltipProvider>
      <aside
        className={cn(
          "fixed left-0 top-0 z-20 hidden h-screen flex-col border-r border-gray-700/50 transition-all duration-300 ease-in-out sm:flex backdrop-blur-xl",
          "bg-gradient-to-b from-gray-900/95 via-gray-800/95 to-gray-900/95 shadow-2xl",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FF9933]/5 via-transparent to-[#FF9933]/5 pointer-events-none"></div>

        {/* Header */}
        <header
          className={cn(
            "relative flex items-center border-b border-gray-700/50 p-4 transition-all duration-300",
            isCollapsed ? "justify-center py-6" : "justify-between"
          )}
        >
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF9933] to-[#FF7700] shadow-lg">
                <Sparkles className="h-4 w-4 text-gray-900" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Code<span className="text-[#FF9933]">X</span>plores
              </span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="group relative h-8 w-8 hover:bg-gray-700/50 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#FF9933]/20"
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
            ) : (
              <ChevronLeft className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
            )}
          </Button>
        </header>

        {/* Navigation */}
        <nav className="relative flex-1 flex flex-col gap-1 px-3 mt-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
          {navItems.map((item, index) =>
            item.subItems ? (
              <SidebarCollapsibleItem
                key={item.label}
                item={item}
                pathname={pathname}
                isCollapsed={isCollapsed}
                index={index}
              />
            ) : (
              <SidebarItem
                key={item.label}
                item={item}
                pathname={pathname}
                isCollapsed={isCollapsed}
                index={index}
              />
            )
          )}
        </nav>

        {/* Footer */}
        <footer className="relative mt-auto border-t border-gray-700/50 p-3">
          {bottomNavItems.map((item, index) => (
            <SidebarItem
              key={item.label}
              item={item}
              pathname={pathname}
              isCollapsed={isCollapsed}
              index={index}
            />
          ))}

          {!isCollapsed && (
            <div className="mt-3 p-3 rounded-xl bg-gradient-to-r from-[#FF9933]/10 to-[#FF7700]/10 border border-[#FF9933]/20">
              <div className="text-xs font-semibold text-[#FF9933] mb-1">
                Upgrade to Pro
              </div>
              <p className="text-xs text-gray-400 mb-2">
                Unlock all AI features
              </p>
              <Button
                size="sm"
                className="w-full bg-gradient-to-r from-[#FF9933] to-[#FF7700] hover:from-[#FF7700] hover:to-[#FF9933] text-gray-900 font-semibold transition-all duration-300"
              >
                Upgrade Now
              </Button>
            </div>
          )}
        </footer>
      </aside>
    </TooltipProvider>
  );
}
