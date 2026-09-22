import Image from "next/image";
import Navbar from "../components/ui/Navbar";
import { StarBackground } from "../components/ui/star-background";
import { HeroTypewriter } from "../components/ui/hero-typewriter";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
<section
  id="home"
  className="relative flex min-h-screen items-center overflow-hidden px-6 py-24"
>
  {/* Animated Stars Background */}
  <StarBackground />

  {/* Hero Content */}
  <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row">

 {/* ========================================= */}
{/* PROFILE IMAGE */}
{/* ========================================= */}

<div className="relative flex items-center justify-center">

  <Image
    src="/profile.jpg"
    alt="Punit Kanwar Rathore"
    width={520}
    height={620}
    priority
    className="
      relative
      z-10
      h-auto
      w-[330px]
      object-contain
      drop-shadow-[0_20px_35px_rgba(0,0,0,0.25)]
      sm:w-[380px]
      lg:w-[430px]
    "
  />

</div>


    {/* Text Content */}
    <div className="flex w-full justify-center">
  <HeroTypewriter />
</div>

  </div>
</section>

{/* About Section */}

      {/* About Section */}


{/* About Section */}
<section
  id="about"
  className="relative min-h-screen overflow-hidden px-6 py-24"
>
  {/* Background Glow */}
  <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
  <div className="pointer-events-none absolute right-[-10%] bottom-[10%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />

  <div className="relative z-10 mx-auto max-w-6xl">

    {/* Heading */}
    <div className="mb-14 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-400">
        About Me
      </p>

      <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
        Get to know{" "}
        <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          me
        </span>
      </h2>

      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
    </div>

    {/* Content */}
    <div className="grid items-center gap-12 lg:grid-cols-2">

      {/* About Text */}
      <div>
        <h3 className="text-2xl font-bold text-white sm:text-3xl">
          I'm{" "}
          <span className="text-blue-400">
            Punit Kanwar Rathore

    
          </span>
        </h3>

        <p className="mt-5 text-base leading-7 text-neutral-300 sm:text-lg">
          I'm a passionate{" "}
          <span className="font-semibold text-purple-400">
            Data Analyst
          </span>{" "}
          who enjoys building modern, scalable, and user-friendly
          digital experiences.
        </p>

        <p className="mt-4 text-sm leading-7 text-neutral-400 sm:text-base">
          I love turning ideas into real-world applications, solving
          problems through clean code, and continuously learning new
          technologies.
        </p>

        <p className="mt-4 text-sm leading-7 text-neutral-400 sm:text-base">
          My goal is to grow as a software engineer while creating
          meaningful products and contributing to real-world projects.
        </p>
      </div>

      {/* What I Do */}
      <div className="group relative">

        {/* Glow */}
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 opacity-10 blur-lg transition duration-500 group-hover:opacity-30" />

        <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 group-hover:-translate-y-1">

          <h3 className="text-2xl font-bold text-white">
            What I do
          </h3>

          <p className="mt-2 text-sm text-neutral-500">
            Things I enjoy building
          </p>

          <div className="mt-6 space-y-3">

            <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-blue-500/10">
              <span className="text-xl">💻</span>
              <div>
                <h4 className="text-sm font-semibold text-white">
                  Full-Stack Development
                </h4>
                <p className="mt-1 text-xs text-neutral-500">
                  Complete web applications
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-purple-500/10">
              <span className="text-xl">🎨</span>
              <div>
                <h4 className="text-sm font-semibold text-white">
                  Frontend Development
                </h4>
                <p className="mt-1 text-xs text-neutral-500">
                  Modern user interfaces
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-pink-500/10">
              <span className="text-xl">⚙️</span>
              <div>
                <h4 className="text-sm font-semibold text-white">
                  Backend Development
                </h4>
                <p className="mt-1 text-xs text-neutral-500">
                  APIs and server-side systems
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-green-500/10">
              <span className="text-xl">🧠</span>
              <div>
                <h4 className="text-sm font-semibold text-white">
                  Problem Solving
                </h4>
                <p className="mt-1 text-xs text-neutral-500">
                  Practical solutions
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  </div>
</section>
{/* Skills Section */}
<section
  id="skills"
  className="relative min-h-screen overflow-hidden px-6 py-24"
>
  {/* Background Glow */}
  <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
  <div className="pointer-events-none absolute right-[-10%] bottom-[10%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />

  <div className="relative z-10 mx-auto max-w-6xl">

    {/* Heading */}
    <div className="mb-14 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-400">
        My Skills
      </p>

      <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
        Technologies I{" "}
        <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          work with
        </span>
      </h2>

      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
    </div>

    {/* Skills Grid */}
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

      {/* React */}
      <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-blue-500/10">
        <div className="text-4xl">⚛️</div>
        <h3 className="mt-4 text-base font-semibold text-white">
          React
        </h3>
        <p className="mt-1 text-xs text-neutral-500">
          Frontend
        </p>
      </div>

      {/* Next.js */}
      <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-purple-500/40 hover:bg-purple-500/10">
        <div className="text-4xl">▲</div>
        <h3 className="mt-4 text-base font-semibold text-white">
          Next.js
        </h3>
        <p className="mt-1 text-xs text-neutral-500">
          Framework
        </p>
      </div>

      {/* JavaScript */}
      <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-yellow-500/40 hover:bg-yellow-500/10">
        <div className="text-4xl">JS</div>
        <h3 className="mt-4 text-base font-semibold text-white">
          JavaScript
        </h3>
        <p className="mt-1 text-xs text-neutral-500">
          Language
        </p>
      </div>

      {/* TypeScript */}
      <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-blue-500/10">
        <div className="text-4xl">TS</div>
        <h3 className="mt-4 text-base font-semibold text-white">
          TypeScript
        </h3>
        <p className="mt-1 text-xs text-neutral-500">
          Language
        </p>
      </div>

      {/* Node.js */}
      <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-green-500/40 hover:bg-green-500/10">
        <div className="text-4xl">🟢</div>
        <h3 className="mt-4 text-base font-semibold text-white">
          Node.js
        </h3>
        <p className="mt-1 text-xs text-neutral-500">
          Backend
        </p>
      </div>

      {/* Express */}
      <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-gray-500/40 hover:bg-gray-500/10">
        <div className="text-4xl">⚡</div>
        <h3 className="mt-4 text-base font-semibold text-white">
          Express.js
        </h3>
        <p className="mt-1 text-xs text-neutral-500">
          Backend
        </p>
      </div>

      {/* MongoDB */}
      <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-green-500/40 hover:bg-green-500/10">
        <div className="text-4xl">🍃</div>
        <h3 className="mt-4 text-base font-semibold text-white">
          MongoDB
        </h3>
        <p className="mt-1 text-xs text-neutral-500">
          Database
        </p>
      </div>

      {/* Git */}
      <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-orange-500/40 hover:bg-orange-500/10">
        <div className="text-4xl">🔀</div>
        <h3 className="mt-4 text-base font-semibold text-white">
          Git & GitHub
        </h3>
        <p className="mt-1 text-xs text-neutral-500">
          Version Control
        </p>
      </div>

    </div>
  </div>
</section>
{/* Certifications Section */}
<section
  id="certifications"
  className="relative min-h-screen overflow-hidden px-6 py-24"
>
  {/* Background Glow */}
  <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />
  <div className="pointer-events-none absolute right-[-10%] bottom-[10%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />

  <div className="relative z-10 mx-auto max-w-6xl">

    {/* Heading */}
    <div className="mb-14 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-purple-400">
        Certifications
      </p>

      <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
        My{" "}
        <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Certifications
        </span>
      </h2>

      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
    </div>

    {/* Certification Cards */}
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

      {/* Certification 1 */}
      <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-purple-500/40">
        
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-2xl">
          🏆
        </div>

        <h3 className="text-lg font-bold text-white">
          Full-Stack Development
        </h3>

        <p className="mt-2 text-sm font-medium text-purple-400">
          Certification Provider
        </p>

        <p className="mt-4 text-sm leading-6 text-neutral-400">
          Certification demonstrating knowledge of modern
          frontend and backend web development.
        </p>

        <p className="mt-5 text-xs text-neutral-500">
          2026
        </p>
      </div>

      {/* Certification 2 */}
      <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-blue-500/40">

        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
          🎓
        </div>

        <h3 className="text-lg font-bold text-white">
          Web Development
        </h3>

        <p className="mt-2 text-sm font-medium text-blue-400">
          Certification Provider
        </p>

        <p className="mt-4 text-sm leading-6 text-neutral-400">
          Certification focused on building responsive and
          modern web applications.
        </p>

        <p className="mt-5 text-xs text-neutral-500">
          2026
        </p>
      </div>

      {/* Certification 3 */}
      <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-pink-500/40">

        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500/10 text-2xl">
          📜
        </div>

        <h3 className="text-lg font-bold text-white">
          Programming & Development
        </h3>

        <p className="mt-2 text-sm font-medium text-pink-400">
          Certification Provider
        </p>

        <p className="mt-4 text-sm leading-6 text-neutral-400">
          Certification demonstrating programming and software
          development fundamentals.
        </p>

        <p className="mt-5 text-xs text-neutral-500">
          2026
        </p>
      </div>

    </div>
  </div>
</section>
{/* Projects Section */}
<section
  id="projects"
  className="relative min-h-screen overflow-hidden px-6 py-24"
>
  {/* Background Glow */}
  <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
  <div className="pointer-events-none absolute right-[-10%] bottom-[10%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />

  <div className="relative z-10 mx-auto max-w-6xl">

    {/* Heading */}
    <div className="mb-14 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-400">
        My Projects
      </p>

      <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
        Things I've{" "}
        <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          built
        </span>
      </h2>

      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
    </div>

    {/* Projects Grid */}
    <div className="grid gap-7 md:grid-cols-2">

      {/* Project 1 */}
      <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-blue-500/40">

        {/* Project Image */}
        <div className="flex h-52 items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20">
          <span className="text-6xl">💻</span>
        </div>

        {/* Project Content */}
        <div className="p-7">

          <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            Featured Project
          </p>

          <h3 className="mt-3 text-2xl font-bold text-white">
            Project One
          </h3>

          <p className="mt-4 text-sm leading-7 text-neutral-400">
            A modern full-stack web application built to solve
            real-world problems with a clean and responsive user
            experience.
          </p>

          {/* Technologies */}
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
              Next.js
            </span>

            <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
              React
            </span>

            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-300">
              Node.js
            </span>
          </div>

          {/* Links */}
          <div className="mt-7 flex gap-3">
            <a
              href="#"
              className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
            >
              Live Demo
            </a>

            <a
              href="#"
              className="rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              GitHub
            </a>
          </div>

        </div>
      </div>

      {/* Project 2 */}
      <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-purple-500/40">

        {/* Project Image */}
        <div className="flex h-52 items-center justify-center bg-gradient-to-br from-purple-500/20 to-pink-500/20">
          <span className="text-6xl">🚀</span>
        </div>

        {/* Project Content */}
        <div className="p-7">

          <p className="text-xs font-semibold uppercase tracking-wider text-purple-400">
            Featured Project
          </p>

          <h3 className="mt-3 text-2xl font-bold text-white">
            Project Two
          </h3>

          <p className="mt-4 text-sm leading-7 text-neutral-400">
            A responsive application focused on delivering a smooth
            user experience with modern frontend and backend
            technologies.
          </p>

          {/* Technologies */}
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
              TypeScript
            </span>

            <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
              Express
            </span>

            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-300">
              MongoDB
            </span>
          </div>

          {/* Links */}
          <div className="mt-7 flex gap-3">
            <a
              href="#"
              className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
            >
              Live Demo
            </a>

            <a
              href="#"
              className="rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              GitHub
            </a>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>
{/* Contact Section */}
{/* Contact Section */}
<section
  id="contact"
  className="relative min-h-screen overflow-hidden px-6 py-24"
>
  {/* Background Glow */}
  <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 animate-pulse rounded-full bg-blue-600/10 blur-[100px]" />
  <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-72 w-72 animate-pulse rounded-full bg-purple-600/10 blur-[100px]" />

  <div className="relative z-10 mx-auto max-w-6xl">

    {/* Heading */}
    <div className="mb-14 text-center animate-[fadeInUp_0.8s_ease-out]">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
        Get In Touch
      </p>

      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Let's{" "}
        <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          connect
        </span>
      </h2>

      <div className="mx-auto mt-4 h-1 w-14 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

      <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-neutral-400">
        Have a project, opportunity, or just want to say hello?
        Feel free to reach out. I'd love to hear from you.
      </p>
    </div>

    {/* Contact Content */}
    <div className="mx-auto grid max-w-5xl gap-7 lg:grid-cols-2">

      {/* Contact Information */}
      <div className="animate-[fadeInLeft_0.9s_ease-out] rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:bg-white/[0.06]">

        <h3 className="text-xl font-bold text-white sm:text-2xl">
          Let's work together
        </h3>

        <p className="mt-3 text-sm leading-6 text-neutral-400">
          I'm always open to discussing new projects, development
          opportunities, collaborations, or interesting ideas.
        </p>

        <div className="mt-7 space-y-4">

          {/* Email */}
          <a
            href="mailto:your-email@example.com"
            className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-2 hover:bg-blue-500/10"
          >
            <span className="text-lg transition duration-300 group-hover:scale-125">
              📧
            </span>

            <div>
              <p className="text-xs text-neutral-500">
                Email
              </p>

              <p className="mt-1 text-sm font-medium text-white">
                your-email@example.com
              </p>
            </div>
          </a>

          {/* Location */}
          <div className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-2 hover:bg-purple-500/10">
            <span className="text-lg transition duration-300 group-hover:scale-125">
              📍
            </span>

            <div>
              <p className="text-xs text-neutral-500">
                Location
              </p>

              <p className="mt-1 text-sm font-medium text-white">
                India
              </p>
            </div>
          </div>

          {/* Availability */}
          <div className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-2 hover:bg-green-500/10">
            <span className="text-lg animate-pulse">
              🟢
            </span>

            <div>
              <p className="text-xs text-neutral-500">
                Availability
              </p>

              <p className="mt-1 text-sm font-medium text-green-400">
                Open to opportunities
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Contact Form */}
      <div className="animate-[fadeInRight_0.9s_ease-out] rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-purple-500/30 hover:bg-white/[0.06]">

        <h3 className="text-xl font-bold text-white sm:text-2xl">
          Send me a message
        </h3>

        <form className="mt-6 space-y-4">

          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-xs font-medium text-neutral-300"
            >
              Name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Your name"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none placeholder:text-neutral-600 transition duration-300 focus:border-blue-500 focus:bg-blue-500/5"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs font-medium text-neutral-300"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="your@email.com"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none placeholder:text-neutral-600 transition duration-300 focus:border-blue-500 focus:bg-blue-500/5"
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-xs font-medium text-neutral-300"
            >
              Message
            </label>

            <textarea
              id="message"
              rows={4}
              placeholder="Tell me about your project..."
              className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none placeholder:text-neutral-600 transition duration-300 focus:border-purple-500 focus:bg-purple-500/5"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/20 active:scale-[0.98]"
          >
            Send Message
          </button>

        </form>
      </div>

    </div>
  </div>
</section>
    </main>
  );
}