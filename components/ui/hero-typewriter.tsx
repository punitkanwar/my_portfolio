"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ResumeDownloadButton } from "./resume-download-button";

const lines = [
  {
    text: "Hi, I'm",
  },
  {
    text: "Punit Kanwar Rathore",
  },
  {
    text: "Senior Full-Stack Software Engineer",
  },
  {
    text: "Building scalable applications, intelligent automation, and integrations that connect business operations.",
  },
];

export function HeroTypewriter() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (lineIndex >= lines.length) {
      const timer = setTimeout(() => {
        setShowButton(true);
      }, 350);

      return () => clearTimeout(timer);
    }

    const currentLine = lines[lineIndex];

    if (charIndex < currentLine.text.length) {
      const timer = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 38);

      return () => clearTimeout(timer);
    }

    const nextLineDelay = lineIndex === 0 ? 350 : 450;

    const timer = setTimeout(() => {
      setLineIndex((prev) => prev + 1);
      setCharIndex(0);
    }, nextLineDelay);

    return () => clearTimeout(timer);
  }, [lineIndex, charIndex]);

  return (
    <div className="w-full text-center">

      {/* ========================================= */}
      {/* HI, I'M */}
      {/* ========================================= */}

      {lineIndex >= 0 && (
        <motion.p
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="
            text-2xl
            font-semibold
            tracking-tight
            text-white
            drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]
            sm:text-3xl
          "
        >
          {lines[0].text.slice(
            0,
            lineIndex === 0
              ? charIndex
              : lines[0].text.length
          )}

          {lineIndex === 0 &&
            charIndex < lines[0].text.length && (
              <span
                className="
                  ml-1
                  inline-block
                  h-6
                  w-[2px]
                  translate-y-1
                  animate-pulse
                  bg-cyan-300
                "
              />
            )}
        </motion.p>
      )}

      {/* ========================================= */}
      {/* NAME */}
      {/* ========================================= */}

      {lineIndex >= 1 && (
        <motion.h1
          initial={{
            opacity: 0,
            y: 15,
            filter: "blur(8px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.5,
          }}
          className="
            mt-4
            text-4xl
            font-bold
            tracking-tight
            sm:text-5xl
            lg:text-6xl
          "
        >
          <span
            className="
              bg-[linear-gradient(90deg,#22d3ee_0%,#60a5fa_35%,#a78bfa_65%,#22d3ee_100%)]
              bg-[length:250%_100%]
              bg-clip-text
              text-transparent
              animate-[nameShimmer_4s_linear_infinite]
              drop-shadow-[0_4px_14px_rgba(34,211,238,0.22)]
            "
          >
            {lines[1].text.slice(
              0,
              lineIndex === 1
                ? charIndex
                : lines[1].text.length
            )}
          </span>

          {/* Typing Cursor */}

          {lineIndex === 1 &&
            charIndex < lines[1].text.length && (
              <span
                className="
                  ml-1
                  inline-block
                  h-10
                  w-[3px]
                  translate-y-1
                  animate-pulse
                  bg-cyan-300
                  shadow-[0_0_10px_rgba(34,211,238,0.7)]
                  sm:h-12
                  lg:h-14
                "
              />
            )}
        </motion.h1>
      )}

      {/* ========================================= */}
      {/* ROLE */}
      {/* ========================================= */}

      {lineIndex >= 2 && (
        <motion.h2
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.45,
          }}
          className="
            mt-4
            text-xl
            font-semibold
            tracking-tight
            text-white
            drop-shadow-[0_3px_10px_rgba(0,0,0,0.3)]
            sm:text-2xl
          "
        >
          {lines[2].text.slice(
            0,
            lineIndex === 2
              ? charIndex
              : lines[2].text.length
          )}

          {lineIndex === 2 &&
            charIndex < lines[2].text.length && (
              <span
                className="
                  ml-1
                  inline-block
                  h-7
                  w-[2px]
                  translate-y-1
                  animate-pulse
                  bg-cyan-300
                  shadow-[0_0_8px_rgba(34,211,238,0.6)]
                "
              />
            )}
        </motion.h2>
      )}

      {/* ========================================= */}
      {/* DESCRIPTION */}
      {/* ========================================= */}

      {lineIndex >= 3 && (
        <motion.p
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.45,
          }}
          className="
            mx-auto
            mt-5
            max-w-2xl
            text-base
            font-medium
            leading-7
            text-white/90
            drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]
            sm:text-lg
          "
        >
          {lines[3].text.slice(
            0,
            lineIndex === 3
              ? charIndex
              : lines[3].text.length
          )}

          {lineIndex === 3 &&
            charIndex < lines[3].text.length && (
              <span
                className="
                  ml-1
                  inline-block
                  h-5
                  w-[2px]
                  translate-y-1
                  animate-pulse
                  bg-cyan-300
                  shadow-[0_0_8px_rgba(34,211,238,0.6)]
                "
              />
            )}
        </motion.p>
      )}

      {showButton && (
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mt-7"
        >
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-neutral-300 sm:text-base">
            Focused on React, TypeScript, Node.js, HubSpot CRM, n8n automation,
            Zuper FSM, and API integrations.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="#projects"
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-cyan-500/40"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              Contact Me
            </a>
            <ResumeDownloadButton className="rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/10" />
          </div>
        </motion.div>
      )}
    </div>
  );
}