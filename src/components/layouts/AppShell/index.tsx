"use client";

import { useState } from "react";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import { menuSidebar } from "@/constants/ListMenu";

type AppShellProps = {
  children: React.ReactNode;
};

const AppShell = (props: AppShellProps) => {
  const { children } = props;
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Toggle sidebar visibility
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <main>
      <div className="flex flex-row h-screen w-full">
        {/* Left Side */}
        <Sidebar isOpen={isSidebarOpen} menu={menuSidebar} />

        {/* Right Side */}
        <div className="w-full">
          <Navbar toggleSidebar={toggleSidebar} />
          {/* Max Height: Screen - Navbar */}
          <div className="h-[calc(100vh-80px)] overflow-y-auto">
            <div className="p-5">{children}</div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AppShell;
