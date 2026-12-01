"use client";

import React, { useState } from "react";
import { FloatingNav } from "./floating-navbar";
import {
  House,
  User,
  Code2,
  BriefcaseBusiness,
  FolderKanban,
  Mail,
  Sun,
  Moon,
  Workflow,
} from "lucide-react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(true);

  const toggleTheme = () => {
    const nextDarkMode = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDarkMode);
    setDarkMode(nextDarkMode);
  };

  const navItems = [
    {
      name: "Home",
      link: "#home",
      icon: (
        <House className="h-4 w-4 text-neutral-500 dark:text-white" />
      ),
    },
    {
      name: "About",
      link: "#about",
      icon: (
        <User className="h-4 w-4 text-neutral-500 dark:text-white" />
      ),
    },
    {
      name: "Skills",
      link: "#skills",
      icon: (
        <Code2 className="h-4 w-4 text-neutral-500 dark:text-white" />
      ),
    },
    {
      name: "Experience",
      link: "#experience",
      icon: (
        <BriefcaseBusiness className="h-4 w-4 text-neutral-500 dark:text-white" />
      ),
    },
    {
      name: "Approach",
      link: "#approach",
      icon: (
        <Workflow className="h-4 w-4 text-neutral-500 dark:text-white" />
      ),
    },
    {
      name: "Strengths",
      link: "#strengths",
      icon: (
        <Code2 className="h-4 w-4 text-neutral-500 dark:text-white" />
      ),
    },
    {
      name: "Projects",
      link: "#projects",
      icon: (
        <FolderKanban className="h-4 w-4 text-neutral-500 dark:text-white" />
      ),
    },
    {
      name: "Contact",
      link: "#contact",
      icon: (
        <Mail className="h-4 w-4 text-neutral-500 dark:text-white" />
      ),
    },
    {
      name: darkMode ? "Light Mode" : "Dark Mode",
      link: "#",
      icon: darkMode ? (
        <Sun className="h-4 w-4 text-yellow-300" />
      ) : (
        <Moon className="h-4 w-4 text-blue-300" />
      ),
    },
  ];

  const originalNavItems = navItems.slice(0, -1);

  return (
    <>
      <FloatingNav navItems={originalNavItems} />

      <button
        onClick={toggleTheme}
        aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={darkMode}
        className="fixed right-6 top-5 z-[5001] flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-white/85 text-slate-800 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-slate-100 dark:border-white/10 dark:bg-black/80 dark:text-white dark:hover:bg-white/10"
      >
        <span
          className="transition-transform duration-500"
          style={{
            transform: darkMode ? "rotate(0deg)" : "rotate(180deg)",
          }}
        >
          {darkMode ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </span>
      </button>
    </>
  );
}