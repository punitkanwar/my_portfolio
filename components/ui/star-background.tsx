"use client";

import React, { useEffect, useState } from "react";

type Star = {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
};

type CloudProps = {
  position: string;
  width: number;
  duration: number;
  delay: number;
  direction?: "left" | "right";
  opacity?: number;
};

function MovingCloud({
  position,
  width,
  duration,
  delay,
  direction = "right",
  opacity = 1,
}: CloudProps) {
  const animationName =
    direction === "left"
      ? "cloudTravelLeft"
      : "cloudTravelRight";

  return (
    <div
      className={`absolute ${position}`}
      style={{
        width: `${width}px`,
        opacity,
        animationName,
        animationDuration: `${duration}s`,
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
        animationDelay: `${delay}s`,
        animationFillMode: "both",
        willChange: "transform",
      }}
    >
      <img
        src="/cute-cloud.png"
        alt=""
        draggable={false}
        className="block h-auto w-full select-none"
      />
    </div>
  );
}

export function StarBackground() {
  const [stars, setStars] = useState<Star[]>([]);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const generatedStars: Star[] = Array.from(
      { length: 120 },
      (_, index) => ({
        id: index,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        duration: Math.random() * 2 + 1,
        delay: Math.random() * 1,
        opacity: Math.random() * 0.6 + 0.3,
      })
    );

    setStars(generatedStars);

    const updateTheme = () => {
      setIsDark(
        document.documentElement.classList.contains("dark")
      );
    };

    updateTheme();

    const observer = new MutationObserver(updateTheme);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

      {/* ================================================= */}
      {/* 🌙 DARK MODE */}
      {/* ================================================= */}

      {isDark && (
        <div className="absolute inset-0 overflow-hidden">

          {/* ================================================= */}
          {/* 🌌 NIGHT SKY */}
          {/* ================================================= */}

          <div
            className="
              absolute
              inset-0
              bg-[radial-gradient(ellipse_at_50%_35%,#101B32_0%,#070D1B_42%,#03060D_75%,#010205_100%)]
            "
          />

          {/* ================================================= */}
          {/* 💙 DEEP BLUE ATMOSPHERE */}
          {/* ================================================= */}

          <div
            className="
              absolute
              inset-0
              bg-[radial-gradient(circle_at_10%_10%,rgba(59,130,246,0.10),transparent_30%)]
            "
          />

          {/* ================================================= */}
          {/* 🌙 PREMIUM CRESCENT MOON */}
          {/* ================================================= */}

          <div
            className="
              absolute
              left-[7%]
              top-[7%]
              z-[3]
              sm:left-[10%]
              sm:top-[8%]
            "
          >

            {/* ================================================= */}
            {/* 🤍 LARGE ATMOSPHERIC GLOW */}
            {/* ================================================= */}

            <div
              className="
                absolute
                -left-[185px]
                -top-[185px]
                h-[450px]
                w-[450px]
                rounded-full
                bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,rgba(219,234,254,0.09)_32%,transparent_70%)]
                blur-[75px]
                animate-[moonAtmosphere_10s_ease-in-out_infinite]
              "
            />

            {/* ================================================= */}
            {/* ✨ SILVER HALO */}
            {/* ================================================= */}

            <div
              className="
                absolute
                -inset-[75px]
                rounded-full
                bg-white/[0.055]
                blur-[48px]
                animate-[moonGlow_7s_ease-in-out_infinite]
              "
            />

            {/* ================================================= */}
            {/* 💙 BLUE-WHITE INNER AURA */}
            {/* ================================================= */}

            <div
              className="
                absolute
                -inset-[38px]
                rounded-full
                bg-blue-100/[0.08]
                blur-[28px]
              "
            />

            {/* ================================================= */}
            {/* 🌙 ACTUAL CRESCENT */}
            {/* ================================================= */}

            <div
              className="
                relative
                h-[88px]
                w-[88px]
                animate-[moonFloat_8s_ease-in-out_infinite]
                sm:h-[98px]
                sm:w-[98px]
              "
            >
              <svg
                viewBox="0 0 100 100"
                className="
                  h-full
                  w-full
                  overflow-visible
                  drop-shadow-[0_0_10px_rgba(255,255,255,0.95)]
                  drop-shadow-[0_0_28px_rgba(226,232,240,0.65)]
                "
                aria-hidden="true"
              >
                <defs>

                  {/* Moon silver gradient */}

                  <radialGradient
                    id="crescentMoonGradient"
                    cx="30%"
                    cy="25%"
                    r="80%"
                  >
                    <stop
                      offset="0%"
                      stopColor="#ffffff"
                    />

                    <stop
                      offset="38%"
                      stopColor="#f8fafc"
                    />

                    <stop
                      offset="70%"
                      stopColor="#e2e8f0"
                    />

                    <stop
                      offset="100%"
                      stopColor="#aebdce"
                    />
                  </radialGradient>

                  {/* Crescent mask */}

                  <mask id="crescentMoonMask">

                    {/* Hide everything first */}

                    <rect
                      x="0"
                      y="0"
                      width="100"
                      height="100"
                      fill="black"
                    />

                    {/* Main moon */}

                    <circle
                      cx="44"
                      cy="50"
                      r="41"
                      fill="white"
                    />

                    {/* Remove the right side */}

                    <circle
                      cx="63"
                      cy="42"
                      r="39"
                      fill="black"
                    />

                  </mask>
                </defs>

                {/* Crescent body */}

                <g mask="url(#crescentMoonMask)">

                  <circle
                    cx="44"
                    cy="50"
                    r="41"
                    fill="url(#crescentMoonGradient)"
                  />

                  {/* Subtle moon craters */}

                  <circle
                    cx="30"
                    cy="32"
                    r="4"
                    fill="#cbd5e1"
                    opacity="0.25"
                  />

                  <circle
                    cx="25"
                    cy="55"
                    r="3"
                    fill="#cbd5e1"
                    opacity="0.22"
                  />

                  <circle
                    cx="35"
                    cy="70"
                    r="5"
                    fill="#cbd5e1"
                    opacity="0.20"
                  />

                  <circle
                    cx="22"
                    cy="43"
                    r="2"
                    fill="#94a3b8"
                    opacity="0.20"
                  />

                </g>

                {/* Soft silver rim */}

                <path
                  d="
                    M 43 9
                    A 41 41 0 0 0 43 91
                  "
                  fill="none"
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.75"
                />
              </svg>
            </div>
          </div>

          {/* ================================================= */}
          {/* ⭐ STARS */}
          {/* ================================================= */}

          <div className="absolute inset-0">

            {stars.map((star) => (
              <span
                key={star.id}
                className="
                  absolute
                  rounded-full
                  bg-white
                  will-change-transform
                  animate-[starFloat_var(--duration)_ease-in-out_infinite]
                "
                style={
                  {
                    left: `${star.left}%`,
                    top: `${star.top}%`,
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    opacity: star.opacity,
                    "--duration": `${star.duration}s`,
                    animationDelay: `${star.delay}s`,
                  } as React.CSSProperties
                }
              />
            ))}

            {/* ================================================= */}
            {/* 🌠 SHOOTING STAR 1 */}
            {/* ================================================= */}

            <span
              className="
                absolute
                left-[10%]
                top-[15%]
                h-px
                w-24
                rotate-[25deg]
                bg-gradient-to-r
                from-transparent
                via-white
                to-transparent
                opacity-0
                animate-[shootingStar_5s_linear_infinite]
              "
            />

            {/* ================================================= */}
            {/* 🌠 SHOOTING STAR 2 */}
            {/* ================================================= */}

            <span
              className="
                absolute
                left-[60%]
                top-[10%]
                h-px
                w-20
                rotate-[25deg]
                bg-gradient-to-r
                from-transparent
                via-cyan-300
                to-transparent
                opacity-0
                animate-[shootingStar_6s_linear_infinite]
              "
              style={{
                animationDelay: "2s",
              }}
            />

            {/* ================================================= */}
            {/* 🌠 SHOOTING STAR 3 */}
            {/* ================================================= */}

            <span
              className="
                absolute
                left-[40%]
                top-[65%]
                h-px
                w-16
                rotate-[25deg]
                bg-gradient-to-r
                from-transparent
                via-purple-300
                to-transparent
                opacity-0
                animate-[shootingStar_7s_linear_infinite]
              "
              style={{
                animationDelay: "4s",
              }}
            />

          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* ☀️ LIGHT MODE */}
      {/* ================================================= */}

      {!isDark && (
        <div className="absolute inset-0 overflow-hidden">

          {/* ================================================= */}
          {/* 🌌 DARK BLUE SKY */}
          {/* ================================================= */}

          <div
            className="
              absolute
              inset-0
              bg-[linear-gradient(135deg,#010B18_0%,#01182A_22%,#022A43_45%,#033B5C_68%,#045274_100%)]
            "
          />

          {/* ================================================= */}
          {/* ☁️ SOFT CENTER ATMOSPHERE */}
          {/* ================================================= */}

          <div
            className="
              absolute
              inset-0
              bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,255,255,0.12),transparent_48%)]
            "
          />

          {/* ================================================= */}
          {/* ☀️ SUN — SAME POSITION AS MOON */}
          {/* ================================================= */}

          <div
            className="
              absolute
              left-[7%]
              top-[7%]
              z-[2]
              sm:left-[10%]
              sm:top-[8%]
            "
          >

            {/* Sun atmosphere */}

            <div
              className="
                absolute
                -left-[180px]
                -top-[180px]
                h-[440px]
                w-[440px]
                rounded-full
                bg-yellow-200/15
                blur-[90px]
                animate-[sunAtmosphere_9s_ease-in-out_infinite]
              "
            />

            {/* Golden halo */}

            <div
              className="
                absolute
                -inset-24
                rounded-full
                bg-yellow-300/25
                blur-[65px]
                animate-[sunGlow_7s_ease-in-out_infinite]
              "
            />

            {/* Inner glow */}

            <div
              className="
                absolute
                -inset-10
                rounded-full
                bg-yellow-100/25
                blur-[35px]
              "
            />

            {/* Sun */}

            <div
              className="
                relative
                h-[58px]
                w-[58px]
                rounded-full
                bg-[radial-gradient(circle_at_30%_25%,#fffde7,#fde68a_40%,#fbbf24_72%,#f97316)]
                shadow-[0_0_35px_rgba(253,224,71,0.8),0_0_100px_rgba(251,191,36,0.3)]
                animate-[sunRise_5s_ease-out_forwards]
                sm:h-[70px]
                sm:w-[70px]
              "
            />
          </div>

          {/* ================================================= */}
          {/* ☀️ MOVING SUNLIGHT */}
          {/* ================================================= */}

          <div
            className="
              absolute
              -left-[15%]
              -top-[20%]
              h-[75%]
              w-[70%]
              rotate-[-18deg]
              rounded-full
              bg-yellow-100/10
              blur-[110px]
              animate-[sunlightDrift_18s_ease-in-out_infinite]
            "
          />

          {/* ================================================= */}
          {/* ☁️ FAST UPPER CLOUD — LEFT → RIGHT */}
          {/* ================================================= */}

          <MovingCloud
            position="left-[-220px] top-[10%]"
            width={175}
            duration={18}
            delay={-3}
            direction="right"
            opacity={0.68}
          />

          {/* ================================================= */}
          {/* ☁️ FAST UPPER CLOUD — RIGHT → LEFT */}
          {/* ================================================= */}

          <MovingCloud
            position="right-[-220px] top-[15%]"
            width={190}
            duration={21}
            delay={-8}
            direction="left"
            opacity={0.62}
          />

          {/* ================================================= */}
          {/* ☁️ MIDDLE CLOUD — LEFT → RIGHT */}
          {/* ================================================= */}

          <MovingCloud
            position="left-[-230px] top-[34%]"
            width={145}
            duration={38}
            delay={-15}
            direction="right"
            opacity={0.38}
          />

          {/* ================================================= */}
          {/* ☁️ MIDDLE CLOUD — RIGHT → LEFT */}
          {/* ================================================= */}

          <MovingCloud
            position="right-[-230px] top-[48%]"
            width={135}
            duration={43}
            delay={-24}
            direction="left"
            opacity={0.36}
          />

          {/* ================================================= */}
          {/* ☁️ LOWER CLOUD — LEFT → RIGHT */}
          {/* ================================================= */}

          <MovingCloud
            position="left-[-220px] top-[70%]"
            width={190}
            duration={75}
            delay={-35}
            direction="right"
            opacity={0.30}
          />

          {/* ================================================= */}
          {/* ☁️ LOWER CLOUD — RIGHT → LEFT */}
          {/* ================================================= */}

          <MovingCloud
            position="right-[-220px] top-[76%]"
            width={200}
            duration={82}
            delay={-48}
            direction="left"
            opacity={0.28}
          />

          {/* ================================================= */}
          {/* ✨ CENTER LIGHT */}
          {/* ================================================= */}

          <div
            className="
              absolute
              left-1/2
              top-[28%]
              h-[50%]
              w-[70%]
              -translate-x-1/2
              rounded-full
              bg-white/[0.035]
              blur-[100px]
            "
          />

          {/* ================================================= */}
          {/* 🌅 HORIZON */}
          {/* ================================================= */}

          <div
            className="
              absolute
              bottom-0
              left-0
              right-0
              h-56
              bg-gradient-to-t
              from-sky-200/15
              to-transparent
            "
          />

        </div>
      )}

    </div>
  );
}