
import React from "react";

// ================= SKILLS =================
const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Tailwind CSS",
  "Java",
  "Spring Boot",
  "MySQL",
  "Git & GitHub",
  "REST API",
  "Node.js",
  "Problem Solving",
];

// ================= PROJECTS =================
const projects = [
  {
    title: "E-Commerce App",
    description:
      "A modern e-commerce web application with product browsing, shopping cart functionality and a responsive user interface.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Student Management",
    description:
      "A student management system designed to manage student records, courses and academic information efficiently.",
    technologies: ["React.js", "Java", "MySQL"],
  },
  {
    title: "Ocean Sentinel",
    description:
      "A technology-based project focused on monitoring ocean conditions and supporting environmental monitoring.",
    technologies: ["React.js", "Java", "MySQL"],
  },
];

// ================= APP =================
function Profile() {
  return (
    <div className="min-h-screen bg-[#070b14] text-white">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#070b14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          {/* Logo */}
          <a
            href="#home"
            className="text-xl font-bold transition hover:text-cyan-400"
          >
            <span className="text-cyan-400">&lt;</span>
            Soham
            <span className="text-cyan-400">/&gt;</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden gap-8 text-sm text-gray-300 md:flex">
            <a
              href="#home"
              className="transition hover:text-cyan-400"
            >
              Home
            </a>

            <a
              href="#about"
              className="transition hover:text-cyan-400"
            >
              About
            </a>

            <a
              href="#skills"
              className="transition hover:text-cyan-400"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="transition hover:text-cyan-400"
            >
              Projects
            </a>

            <a
              href="#contact"
              className="transition hover:text-cyan-400"
            >
              Contact
            </a>
          </div>

          {/* Talk Button */}
          <a
            href="#contact"
            className="rounded-full border border-cyan-400/40 px-5 py-2 text-sm text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
          >
            Let's Talk
          </a>

        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
      >

        {/* Background Glow */}
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">

          {/* Hero Content */}
          <div>

            <p className="mb-5 font-mono text-cyan-400">
              Hello, I'm
            </p>

            <h1 className="text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
              Soham
              <br />

              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Chalke
              </span>
            </h1>

            <h2 className="mt-6 text-2xl font-semibold text-gray-300">
              Full Stack Developer
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-gray-400">
              I build modern, responsive and user-friendly web applications
              using React, Java, JavaScript, databases and modern development
              technologies.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href="#projects"
                className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-black transition duration-300 hover:-translate-y-1 hover:bg-cyan-300"
              >
                View My Work →
              </a>

              <a
                href="#contact"
                className="rounded-lg border border-white/20 px-6 py-3 font-semibold transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
              >
                Contact Me
              </a>

            </div>

            {/* Social Links */}
            <div className="mt-10 flex gap-6 text-gray-400">

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-cyan-400"
              >
                GitHub
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-cyan-400"
              >
                LinkedIn
              </a>

              <a
                href="#contact"
                className="transition hover:text-cyan-400"
              >
                Resume
              </a>

            </div>

          </div>

          {/* Developer Card */}
          <div className="relative">

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl backdrop-blur">

              {/* Window Header */}
              <div className="flex items-center gap-2 border-b border-white/10 pb-4">

                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />

                <span className="ml-3 font-mono text-xs text-gray-500">
                  developer.js
                </span>

              </div>

              {/* Code */}
              <div className="mt-6 font-mono text-sm leading-8">

                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-cyan-300">developer</span> = {"{"}
                </p>

                <p className="pl-6">
                  name:{" "}
                  <span className="text-green-400">
                    "Soham Chalke"
                  </span>,
                </p>

                <p className="pl-6">
                  role:{" "}
                  <span className="text-green-400">
                    "Full Stack Developer"
                  </span>,
                </p>

                <p className="pl-6">
                  education:{" "}
                  <span className="text-green-400">
                    "Computer Engineering"
                  </span>,
                </p>

                <p className="pl-6">
                  skills: [
                </p>

                <p className="pl-12 text-yellow-300">
                  "React.js",
                </p>

                <p className="pl-12 text-yellow-300">
                  "Java",
                </p>

                <p className="pl-12 text-yellow-300">
                  "JavaScript",
                </p>

                <p className="pl-12 text-yellow-300">
                  "MySQL",
                </p>

                <p className="pl-6">
                  ]
                </p>

                <p>{"};"}</p>

              </div>

              {/* Status */}
              <div className="mt-6 rounded-lg bg-cyan-400/5 p-4 text-sm text-gray-400">

                <span className="text-cyan-400">●</span>{" "}
                Open to internships & opportunities

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="border-t border-white/10 px-6 py-24"
      >

        <div className="mx-auto max-w-6xl">

          <p className="font-mono text-cyan-400">
            01. About Me
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Building things that solve problems.
          </h2>

          <div className="mt-8 max-w-3xl space-y-5 leading-8 text-gray-400">

            <p>
              I'm Soham Chalke, a Computer Engineering student passionate
              about software development, web technologies and problem
              solving.
            </p>

            <p>
              I enjoy transforming ideas into practical applications using
              React.js, Java, JavaScript, databases and modern development
              tools.
            </p>

            <p>
              My current goal is to become a strong Full Stack Developer
              while continuously improving my programming and software
              development skills.
            </p>

          </div>

        </div>

      </section>

      {/* ================= SKILLS ================= */}
      <section
        id="skills"
        className="bg-white/[0.02] px-6 py-24"
      >

        <div className="mx-auto max-w-6xl">

          <p className="font-mono text-cyan-400">
            02. Skills
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Technologies I work with
          </h2>

          {/* Dynamic Skills */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {skills.map((skill) => (
              <div
                key={skill}
                className="group rounded-xl border border-white/10 bg-[#0c1220] p-5 text-gray-300 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10"
              >

                <span className="mr-3 text-cyan-400">
                  ▹
                </span>

                {skill}

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================= PROJECTS ================= */}
      <section
        id="projects"
        className="px-6 py-24"
      >

        <div className="mx-auto max-w-6xl">

          <p className="font-mono text-cyan-400">
            03. Projects
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Things I've built
          </h2>

          {/* Dynamic Projects */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {projects.map((project) => (
              <div
                key={project.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-cyan-500/10"
              >

                {/* Project Icon */}
                <div className="flex items-center justify-between">

                  <span className="text-3xl text-cyan-400">
                    ◇
                  </span>

                  <span className="text-xl text-gray-500 transition group-hover:text-cyan-400">
                    ↗
                  </span>

                </div>

                {/* Project Title */}
                <h3 className="mt-6 text-xl font-bold transition group-hover:text-cyan-400">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">

                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300"
                    >
                      {technology}
                    </span>
                  ))}

                </div>

                <button
                  type="button"
                  className="mt-6 font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  View Project →
                </button>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================= CONTACT ================= */}
      <section
        id="contact"
        className="border-t border-white/10 px-6 py-28"
      >

        <div className="mx-auto max-w-3xl text-center">

          <p className="font-mono text-cyan-400">
            04. What's Next?
          </p>

          <h2 className="mt-4 text-5xl font-black">
            Let's build something
            <span className="text-cyan-400">
              {" "}great.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-400">
            I'm interested in new projects, internships, collaborations
            and opportunities to learn and grow as a Full Stack Developer.
          </p>

          <a
            href="mailto:your-email@gmail.com"
            className="mt-8 inline-block rounded-lg bg-cyan-400 px-8 py-4 font-semibold text-black transition duration-300 hover:-translate-y-1 hover:bg-cyan-300"
          >
            Say Hello →
          </a>

        </div>

      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">

        <p>
          Designed & Built with{" "}
          <span className="text-cyan-400">
            React + Tailwind CSS
          </span>
        </p>

        <p className="mt-2">
          © 2026 Soham Chalke
        </p>

      </footer>

    </div>
  );
}

export default Profile;

