"use client";

import { useState } from "react";
import Sidebar from "../../components/dashboard/layout/Sidebar";
import Header from "../../components/dashboard/layout/Header";

export default function DashboardLayout({ children }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="relative flex min-h-screen w-full bg-gray-900 text-white">
      {/* Sidebar is now positioned absolutely and fixed to the left */}
      <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />

      {/* Main content area with a left margin that adjusts based on sidebar state */}
      <div
        className={`flex flex-1 flex-col transition-all duration-300 ease-in-out ${
          isCollapsed ? "sm:ml-14" : "sm:ml-64"
        }`}
      >
        <Header />
        {/* The main element will now handle its own scrolling */}
        <main className="flex-1 overflow-y-auto p-4 sm:px-6 md:gap-8">
          {children}
        </main>
      </div>
    </div>
  );
}
