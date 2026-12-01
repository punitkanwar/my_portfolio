"use client";

import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { cn } from "@/lib/utils";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;

    // Always show navbar at the top of the page
    if (current < 80) {
      setVisible(true);
      return;
    }

    // Scrolling down → hide
    if (current > previous) {
      setVisible(false);
    }

    // Scrolling up → show
    else if (current < previous) {
      setVisible(true);
    }
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{
            opacity: 0,
            y: -30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -30,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          className={cn(
            "fixed left-1/2 top-5 z-[5000] -translate-x-1/2",
            "w-[calc(100%-2rem)] max-w-fit",
            className
          )}
        >
          {/* Main Navbar */}
          <div
            className={cn(
              "flex items-center justify-center",
              "rounded-full",
              "border border-slate-300/70 dark:border-white/10",
              "bg-white/85 dark:bg-black/80",
              "px-2 py-2",
              "shadow-[0_10px_40px_rgba(0,0,0,0.45)]",
              "backdrop-blur-xl"
            )}
          >
            {/* Navigation Items */}
            <div className="flex items-center gap-1">
              {navItems.map((navItem, idx) => (
                <a
                  key={`link-${idx}`}
                  href={navItem.link}
                  className={cn(
                    "group relative flex items-center gap-2",
                    "rounded-full px-3 py-2",
                    "text-sm font-bold text-slate-700 dark:text-white",
                    "transition-all duration-300",
                    "hover:bg-slate-200/70 dark:hover:bg-white/10",
                    "hover:text-cyan-300",
                    "hover:-translate-y-[1px]"
                  )}
                >
                  {/* Icon */}
                  {navItem.icon && (
                    <span
                      className={cn(
                        "flex items-center justify-center",
                        "transition-all duration-300",
                        "group-hover:scale-110",
                        "group-hover:text-cyan-300"
                      )}
                    >
                      {navItem.icon}
                    </span>
                  )}

                  {/* Name */}
                  <span className="hidden md:block whitespace-nowrap">
                    {navItem.name}
                  </span>

                  {/* Bottom Glow */}
                  <span
                    className={cn(
                      "absolute bottom-1 left-1/2",
                      "h-[2px] w-0 -translate-x-1/2",
                      "rounded-full",
                      "bg-gradient-to-r from-cyan-400 to-blue-500",
                      "transition-all duration-300",
                      "group-hover:w-1/2"
                    )}
                  />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};