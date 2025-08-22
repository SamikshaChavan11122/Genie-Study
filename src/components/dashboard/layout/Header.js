import Link from "next/link";
import {
  PanelLeft,
  Home,
  Briefcase,
  BookOpen,
  Trophy,
  Network,
  BarChart3,
  Bot,
  Users2,
  Bell,
  Search,
  Sparkles,
  ChevronDown,
} from "lucide-react";

import { Button } from "../../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "../../ui/sheet";

export default function Header() {
  const navItems = [
    { href: "/dashboard", icon: Home, label: "Dashboard" },
    { href: "/dashboard/career", icon: Briefcase, label: "Career Hub" },
    { href: "/dashboard/learning", icon: BookOpen, label: "Learning Center" },
    { href: "/dashboard/opportunities", icon: Trophy, label: "Opportunities" },
    { href: "/dashboard/community", icon: Network, label: "Community" },
    { href: "/dashboard/progress", icon: BarChart3, label: "My Progress" },
    { href: "/dashboard/ai-assistant", icon: Bot, label: "AI Assistant" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-gradient-to-r from-gray-900/95 via-gray-800/95 to-gray-900/95 border-b border-gray-700/50 shadow-2xl">
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FF9933]/10 via-transparent to-[#FF9933]/5 animate-pulse"></div>

      <div className="relative flex h-16 items-center gap-4 px-4 sm:px-6 sm:pl-80">
        {/* Mobile Menu Button */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              className="sm:hidden relative group bg-gray-800/80 hover:bg-gray-700/80 border border-gray-600/50 hover:border-[#FF9933]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#FF9933]/20"
            >
              <PanelLeft className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="sm:max-w-xs bg-gradient-to-b from-gray-800 to-gray-900 border-gray-700/50 text-white backdrop-blur-xl"
          >
            <nav className="grid gap-3 text-lg font-medium pt-4">
              {/* Logo in mobile menu */}
              <Link
                href="/dashboard"
                className="group flex items-center gap-3 mb-6 p-3 rounded-xl bg-gradient-to-r from-[#FF9933] to-[#FF7700] text-gray-900 font-bold transition-all duration-300 hover:shadow-lg hover:shadow-[#FF9933]/30"
              >
                <Users2 className="h-6 w-6 transition-all group-hover:scale-110" />
                <span className="text-lg">CodeXplores</span>
              </Link>

              {navItems.map((item, index) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-4 p-3 rounded-xl text-gray-300 hover:text-white hover:bg-gray-700/50 transition-all duration-300 hover:translate-x-1"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <item.icon className="h-5 w-5 transition-all duration-200 group-hover:scale-110 group-hover:text-[#FF9933]" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        {/* Welcome Message with Animation */}
        <div className="flex-1 flex items-center justify-center sm:justify-start">
          <div className="relative">
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent animate-fade-in">
              Welcome Back,
              <span className="ml-2 text-[#FF9933] animate-pulse">Priya!</span>
            </h1>
            <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-[#FF9933] to-transparent animate-slide-in"></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Search Button */}
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:flex relative group bg-gray-800/50 hover:bg-gray-700/80 border border-gray-600/30 hover:border-[#FF9933]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#FF9933]/20"
          >
            <Search className="h-5 w-5 transition-all duration-200 group-hover:scale-110" />
            <span className="sr-only">Search</span>
          </Button>

          {/* Notifications Button */}
          <Button
            variant="ghost"
            size="icon"
            className="relative group bg-gray-800/50 hover:bg-gray-700/80 border border-gray-600/30 hover:border-[#FF9933]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#FF9933]/20"
          >
            <Bell className="h-5 w-5 transition-all duration-200 group-hover:scale-110" />
            <div className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full animate-ping"></div>
            <div className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></div>
            <span className="sr-only">Notifications</span>
          </Button>

          {/* Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative group flex items-center gap-2 h-10 px-3 bg-gray-800/50 hover:bg-gray-700/80 border border-gray-600/30 hover:border-[#FF9933]/50 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#FF9933]/20"
              >
                <div className="relative">
                  <img
                    src="https://placehold.co/32x32/FF9933/000000?text=P"
                    width={32}
                    height={32}
                    alt="Avatar"
                    className="rounded-lg transition-all duration-300 group-hover:scale-105"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 border-2 border-gray-800 rounded-full"></div>
                </div>
                <ChevronDown className="h-4 w-4 hidden sm:block transition-transform duration-200 group-hover:rotate-180" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-64 bg-gray-800/95 backdrop-blur-xl border-gray-700/50 text-white shadow-2xl animate-fade-in"
            >
              <DropdownMenuLabel className="flex items-center gap-3 p-3">
                <img
                  src="https://placehold.co/40x40/FF9933/000000?text=P"
                  width={40}
                  height={40}
                  alt="Avatar"
                  className="rounded-lg"
                />
                <div>
                  <div className="font-semibold">Priya Sharma</div>
                  <div className="text-sm text-gray-400">
                    priya@codexplores.com
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-gray-700/50" />
              <DropdownMenuItem className="flex items-center gap-3 p-3 hover:bg-gray-700/50 cursor-pointer transition-colors">
                <Sparkles className="h-4 w-4 text-[#FF9933]" />
                Upgrade to Pro
              </DropdownMenuItem>
              <DropdownMenuItem className="p-3 hover:bg-gray-700/50 cursor-pointer transition-colors">
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem className="p-3 hover:bg-gray-700/50 cursor-pointer transition-colors">
                Support
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-gray-700/50" />
              <DropdownMenuItem className="p-3 hover:bg-red-500/10 hover:text-red-400 cursor-pointer transition-colors">
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-slide-in {
          animation: slide-in 1s ease-out 0.3s both;
        }
      `}</style>
    </header>
  );
}
