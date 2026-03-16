import { useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { FiUser, FiCode, FiFolder, FiBook, FiMail, FiGithub } from 'react-icons/fi'
import profilePic from '../profilePic.png'

const About = () => (
  <section id="about" className="space-y-8 animate-fade-in">
    <div className="space-y-3 text-center md:text-left animate-slide-up">
      <p className="inline-flex items-center gap-2 rounded-full border border-sky-500/40 bg-sky-500/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-300 hover-lift">
        <FiUser className="h-3 w-3" />
        Home / About Me
      </p>
      <p className="text-sm text-slate-400">
        Personal web portfolio for{' '}
        <span className="font-semibold text-sky-400">IPT Midterm Project</span>
      </p>
      <h1 className="text-3xl font-semibold leading-tight text-slate-50 sm:text-4xl">
        Eduard P. Binlayo Jr. • IT Student &amp; Aspiring Web Developer
      </h1>
    </div>

    <div className="grid gap-8 md:grid-cols-[0.9fr,1.2fr] md:items-start">
      {/* profile card (first) */}
      <div className="mx-auto w-full max-w-xs space-y-4 md:order-1 animate-slide-in-left">
        <div className="group relative rounded-3xl border border-slate-700/80 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-4 shadow-[0_25px_60px_rgba(15,23,42,0.95)] shadow-sky-500/20 hover-lift transition-all duration-500 backdrop-blur-sm animate-fade-in animate-slide-up">
          {/* Card glow effect */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sky-500/10 via-transparent to-cyan-500/5 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative overflow-hidden rounded-2xl border border-slate-600/60 bg-slate-950/80 backdrop-blur-sm">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sky-500/20 via-transparent to-transparent opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
            <img
              src={profilePic}
              alt="Photo of Eduard"
              className="h-72 w-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
            />
            {/* Image overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          <div className="mt-4 space-y-2 text-sm text-center">
            <div className="flex items-center gap-2 justify-center">
              <div className="h-2 w-2 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 animate-pulse" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                Student • Web Developer
              </p>
            </div>
            <p className="text-sm font-semibold text-slate-50 bg-gradient-to-r from-slate-100 to-slate-200 bg-clip-text text-transparent">
              Eduard P. Binlayo Jr.
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Enjoys learning new tools and building innovative projects to practice
              real‑world skills in web development.
            </p>
          </div>
        </div>
      </div>

      {/* text column (second) */}
      <div className="space-y-6 text-sm leading-relaxed text-slate-200 md:order-2 animate-slide-in-right">
        <div className="group relative rounded-3xl border border-slate-700/60 bg-slate-950/70 p-6 shadow-lg shadow-slate-950/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_25px_70px_rgba(15,23,42,0.7)]">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sky-500/10 to-cyan-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <h2 className="mb-3 text-lg font-semibold text-slate-50 text-center">
            About Me
          </h2>
          <p className="mb-4">
            Hi! I’m Eduard, an IT student who is currently learning the basics of front-end web development.
            I enjoy creating simple and responsive web pages and slowly improving my skills in HTML,
            CSS, and JavaScript. I’m also interested in understanding how websites work, from what users
            see in the browser to how the back end processes data. As I continue studying, I want to gain
            more experience in building web applications and improving my coding skills.
          </p>
          <p>
            Right now, I’m focusing on learning HTML, CSS, JavaScript, Tailwind, and React to improve my
            front-end development skills. This portfolio is one of my first hands-on projects where I’m
            practicing how to build proper layouts, make websites responsive, and create simple interactive
            UI features. Through this project, I’m also trying to understand accessibility and how to make
            web pages easier for users to navigate and use. It’s part of my journey as an IT student to
            gain more experience in building real web applications and improving my coding skills step by step.
          </p>
        </div>

        <div className="grid gap-4 text-xs text-slate-100 sm:grid-cols-2">
          <div className="group relative rounded-2xl border border-slate-700/60 bg-gradient-to-br from-slate-900/80 to-slate-950/80 p-4 hover-lift transition-all duration-300 hover:border-sky-500/60 hover:shadow-lg hover:shadow-sky-500/20 backdrop-blur-sm">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 animate-pulse" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                  Biggest accomplishment
                </p>
              </div>
              <p className="text-slate-200 leading-relaxed">
                Finishing my first working website and presenting it confidently in
                class, plus building IoT projects with Arduino.
              </p>
            </div>
          </div>
          <div className="group relative rounded-2xl border border-slate-700/60 bg-gradient-to-br from-slate-900/80 to-slate-950/80 p-4 hover-lift transition-all duration-300 hover:border-sky-500/60 hover:shadow-lg hover:shadow-sky-500/20 backdrop-blur-sm">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-300 animate-pulse" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                  Area of interest
                </p>
              </div>
              <p className="text-slate-200 leading-relaxed">
                Front‑end web development, modern UI design, and IoT solutions for real-world problems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

const Skills = () => (
  <section id="skills" className="space-y-8 animate-fade-in">
    <div className="animate-slide-up">
      <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
        <FiCode className="h-3 w-3" />
        Skills
      </p>
      <h2 className="text-lg font-semibold text-slate-50">
        What I can work with right now
      </h2>
    </div>

    <div className="grid gap-6 md:grid-cols-2">
      <article className="group relative rounded-3xl border border-slate-800/60 bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.9)] shadow-sky-500/10 hover-lift transition-all duration-300 hover:border-sky-500/80 hover:shadow-sky-500/40 backdrop-blur-sm animate-slide-in-left">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sky-500/5 via-cyan-500/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-2 w-2 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 animate-pulse" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Programming Languages
            </p>
          </div>
          <ul className="space-y-3 text-sm text-slate-100">
            <li className="flex items-start gap-3 group/item">
              <span className="mt-1 h-1.5 w-4 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 animate-pulse shadow-sm shadow-sky-500/50" />
              <span className="group-hover/item:text-sky-200 transition-colors duration-200">HTML for structuring pages and content</span>
            </li>
            <li className="flex items-start gap-3 group/item">
              <span className="mt-1 h-1.5 w-4 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 animate-pulse shadow-sm shadow-sky-500/50" />
              <span className="group-hover/item:text-sky-200 transition-colors duration-200">CSS and Tailwind CSS for styling and layouts</span>
            </li>
            <li className="flex items-start gap-3 group/item">
              <span className="mt-1 h-1.5 w-4 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 animate-pulse shadow-sm shadow-sky-500/50" />
              <span className="group-hover/item:text-sky-200 transition-colors duration-200">Basic JavaScript for simple page interactions</span>
            </li>
          </ul>
        </div>
      </article>

      <article className="group relative rounded-3xl border border-slate-800/60 bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.9)] shadow-sky-500/10 hover-lift transition-all duration-300 hover:border-sky-500/80 hover:shadow-sky-500/40 backdrop-blur-sm animate-slide-in-right">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/5 via-pink-500/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-2 w-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-300 animate-pulse" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              IoT &amp; Hardware
            </p>
          </div>
          <ul className="space-y-3 text-sm text-slate-100">
            <li className="flex items-start gap-3 group/item">
              <span className="mt-1 h-1.5 w-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-300 animate-pulse shadow-sm shadow-purple-500/50" />
              <span className="group-hover/item:text-purple-200 transition-colors duration-200">Arduino programming for microcontroller projects</span>
            </li>
            <li className="flex items-start gap-3 group/item">
              <span className="mt-1 h-1.5 w-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-300 animate-pulse shadow-sm shadow-purple-500/50" />
              <span className="group-hover/item:text-purple-200 transition-colors duration-200">Sensor integration and data collection</span>
            </li>
            <li className="flex items-start gap-3 group/item">
              <span className="mt-1 h-1.5 w-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-300 animate-pulse shadow-sm shadow-purple-500/50" />
              <span className="group-hover/item:text-purple-200 transition-colors duration-200">IoT platform development for monitoring systems</span>
            </li>
          </ul>
        </div>
      </article>
    </div>

    <div className="grid gap-6 md:grid-cols-2">
      <article className="group relative rounded-3xl border border-slate-800/60 bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.9)] shadow-sky-500/10 hover-lift transition-all duration-300 hover:border-sky-500/80 hover:shadow-sky-500/40 backdrop-blur-sm animate-slide-in-left">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-500/5 via-teal-500/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 animate-pulse" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Tools &amp; Platforms
            </p>
          </div>
          <p className="mb-4 text-sm text-slate-200 leading-relaxed">
            I use simple but powerful tools that help me write, test, and
            share my code.
          </p>
          <div className="flex flex-wrap gap-3 text-xs">
            <span className="group/tag relative rounded-full border border-slate-600/60 bg-slate-900/60 px-4 py-2 hover-lift transition-all duration-200 hover:border-sky-500/60 hover:bg-sky-500/10 backdrop-blur-sm">
              <span className="relative z-10 bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent group-hover/tag:from-sky-200 group-hover/tag:to-cyan-200 transition-all duration-200">
                VS Code / Cursor
              </span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500/10 to-cyan-500/10 opacity-0 group-hover/tag:opacity-100 transition-opacity duration-200" />
            </span>
            <span className="group/tag relative rounded-full border border-slate-600/60 bg-slate-900/60 px-4 py-2 hover-lift transition-all duration-200 hover:border-sky-500/60 hover:bg-sky-500/10 backdrop-blur-sm">
              <span className="relative z-10 bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent group-hover/tag:from-sky-200 group-hover/tag:to-cyan-200 transition-all duration-200">
                Git &amp; GitHub
              </span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500/10 to-cyan-500/10 opacity-0 group-hover/tag:opacity-100 transition-opacity duration-200" />
            </span>
            <span className="group/tag relative rounded-full border border-slate-600/60 bg-slate-900/60 px-4 py-2 hover-lift transition-all duration-200 hover:border-sky-500/60 hover:bg-sky-500/10 backdrop-blur-sm">
              <span className="relative z-10 bg-gradient-to-r from-slate-200 to-slate-100 bg-clip-text text-transparent group-hover/tag:from-sky-200 group-hover/tag:to-cyan-200 transition-all duration-200">
                Browser DevTools
              </span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500/10 to-cyan-500/10 opacity-0 group-hover/tag:opacity-100 transition-opacity duration-200" />
            </span>
          </div>
        </div>
      </article>

      <article className="group relative rounded-3xl border border-slate-800/60 bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.9)] shadow-sky-500/10 hover-lift transition-all duration-300 hover:border-sky-500/80 hover:shadow-sky-500/40 backdrop-blur-sm animate-slide-in-right">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-rose-500/5 via-pink-500/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-2 w-2 rounded-full bg-gradient-to-r from-rose-400 to-pink-300 animate-pulse" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Interests &amp; Goals
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-1">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Interests
              </p>
              <ul className="space-y-2 text-sm text-slate-200">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1 w-1 rounded-full bg-gradient-to-r from-rose-400 to-pink-300 animate-pulse" />
                  <span>Designing clean, simple interfaces that are easy to read</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1 w-1 rounded-full bg-gradient-to-r from-rose-400 to-pink-300 animate-pulse" />
                  <span>Adding small animations that make a site feel alive</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1 w-1 rounded-full bg-gradient-to-r from-rose-400 to-pink-300 animate-pulse" />
                  <span>Learning how real-world websites are built and deployed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1 w-1 rounded-full bg-gradient-to-r from-rose-400 to-pink-300 animate-pulse" />
                  <span>Building IoT solutions for real-world problems</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Goals
              </p>
              <ul className="space-y-2 text-sm text-slate-200">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1 w-1 rounded-full bg-gradient-to-r from-rose-400 to-pink-300 animate-pulse" />
                  <span>Finish more practice projects and mini‑apps</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1 w-1 rounded-full bg-gradient-to-r from-rose-400 to-pink-300 animate-pulse" />
                  <span>Get comfortable with React components and props</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1 w-1 rounded-full bg-gradient-to-r from-rose-400 to-pink-300 animate-pulse" />
                  <span>Build a portfolio that I am confident to show others</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1 w-1 rounded-full bg-gradient-to-r from-rose-400 to-pink-300 animate-pulse" />
                  <span>Explore more IoT projects and hardware integration</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
)

const Projects = () => (
  <section
    id="projects"
    className="group relative space-y-6 rounded-3xl border border-slate-800/60 bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-6 shadow-[0_25px_60px_rgba(15,23,42,0.95)] animate-fade-in hover-lift transition-all duration-300 backdrop-blur-sm"
  >
    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/5 via-purple-500/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative animate-slide-up">
      <div className="flex items-center gap-2 mb-2">
        <div className="h-2 w-2 rounded-full bg-gradient-to-r from-indigo-400 to-purple-300 animate-pulse" />
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-400">
          <FiFolder className="h-3 w-3" />
          Projects
        </p>
      </div>
      <h2 className="text-lg font-semibold text-slate-50 bg-gradient-to-r from-slate-100 to-slate-200 bg-clip-text text-transparent">
        Small steps, real projects
      </h2>
      <p className="mt-1 text-xs text-slate-300">
        This project helped me apply what I learned in class and from
        self‑study.
      </p>
    </div>

    <div className="relative space-y-4 text-sm">
      <article className="group/project relative rounded-2xl border border-slate-700/60 bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-5 hover-lift transition-all duration-300 hover:border-sky-500/60 hover:shadow-lg hover:shadow-sky-500/20 backdrop-blur-sm animate-slide-in-left">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/5 to-cyan-500/5 opacity-0 group-hover/project:opacity-100 transition-opacity duration-300" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-2 w-2 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 animate-pulse" />
            <div className="text-sm font-semibold text-slate-50 bg-gradient-to-r from-slate-100 to-slate-200 bg-clip-text text-transparent">
              Student Web Portfolio
            </div>
          </div>
          <div className="mb-3 text-[11px] text-slate-400">
            Role: designer & developer • Tech: HTML, CSS, React, Tailwind
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            A single‑page site that introduces who I am, my skills, and my
            projects for IPT Midterm Project.
         </p>
        </div>
      </article>

      <article className="group/project relative rounded-2xl border border-slate-700/60 bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-5 hover-lift transition-all duration-300 hover:border-emerald-500/60 hover:shadow-lg hover:shadow-emerald-500/20 backdrop-blur-sm animate-slide-in-right">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover/project:opacity-100 transition-opacity duration-300" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 animate-pulse" />
            <div className="text-sm font-semibold text-slate-50 bg-gradient-to-r from-slate-100 to-slate-200 bg-clip-text text-transparent">
              Simple Landing Page
            </div>
          </div>
          <div className="mb-3 text-[11px] text-slate-400">
            Role: front‑end developer • Tech: HTML, CSS, JavaScript
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            A practice layout for a fictional app where I experimented with
            sections, buttons, and basic responsiveness.
          </p>
        </div>
      </article>

      <article className="group/project relative rounded-2xl border border-slate-700/60 bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-5 hover-lift transition-all duration-300 hover:border-purple-500/60 hover:shadow-lg hover:shadow-purple-500/20 backdrop-blur-sm animate-slide-in-left">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover/project:opacity-100 transition-opacity duration-300" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-2 w-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-300 animate-pulse" />
            <div className="text-sm font-semibold text-slate-50 bg-gradient-to-r from-slate-100 to-slate-200 bg-clip-text text-transparent">
              Flood Monitoring and Preparedness System
            </div>
          </div>
          <div className="mb-3 text-[11px] text-slate-400">
            Role: IoT developer • Tech: Arduino, Sensors, IoT Platform
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            An IoT-based system using Arduino to monitor flood levels and provide
            early warnings for flood preparedness and disaster management.
          </p>
        </div>
      </article>
    </div>
  </section>
)

const Reflection = () => (
  <section
    id="reflection"
    className="group relative space-y-6 rounded-3xl border border-slate-800/60 bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-6 shadow-[0_25px_60px_rgba(15,23,42,0.95)] animate-fade-in hover-lift transition-all duration-300 backdrop-blur-sm"
  >
    <div className="relative animate-slide-up">
      <div className="flex items-center gap-2 mb-2">
        <div className="h-2 w-2 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 animate-pulse" />
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-sky-400">
          <FiBook className="h-3 w-3" />
          Reflection
        </p>
      </div>
      <h2 className="text-lg font-semibold text-slate-50 bg-gradient-to-r from-slate-100 to-slate-200 bg-clip-text text-transparent">
        What I learned & what I want to learn next
      </h2>
    </div>

    <div className="space-y-5 text-sm text-slate-200">
      <div>
        <p className="mb-2 font-semibold text-slate-100">
          1. What are the concepts you’ve learned in our discussion in Full-stack development and React.js Framework?
        </p>
        <p className="leading-relaxed">
          In our discussion about full-stack development and React.js, I learned that full-stack development involves working on both the front-end and back-end of a web application. The front-end is the part that users see, while the back-end handles the server and database. I also learned that React.js, developed by Meta Platforms, is a JavaScript library used to create interactive user interfaces. We also discussed concepts like components, props, and state, which help organize and manage data in a web application.
        </p>
      </div>

      <div>
        <p className="mb-2 font-semibold text-slate-100">
          2. What are the concepts that you still want to learn further?
        </p>
        <p className="leading-relaxed">
          I still want to learn more about connecting the front-end to the back-end using APIs, working with databases, and using React hooks and routing. I also want to learn how to deploy a web application online so that it can be accessed by users. These will help me improve my skills in web development as a BSIT student.
        </p>
      </div>
    </div>
  </section>
)

const Contact = () => (
  <section
    id="contact"
    className="group relative space-y-4 rounded-3xl border border-slate-800/60 bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-6 text-xs text-slate-200 shadow-[0_25px_60px_rgba(15,23,42,0.95)] animate-fade-in hover-lift transition-all duration-300 backdrop-blur-sm"
  >
    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-rose-500/5 via-pink-500/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative">
      <div className="flex items-center gap-2 mb-3">
        <div className="h-2 w-2 rounded-full bg-gradient-to-r from-rose-400 to-pink-300 animate-pulse" />
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400 animate-bounce-in">
          <FiMail className="h-3 w-3" />
          Contact
        </p>
      </div>
      <p className="mb-4 leading-relaxed">
        If you want to know more about my work or give feedback on this
        portfolio, you can reach me through:
      </p>
      <ul className="space-y-3">
        <li className="group/link">
          <span className="inline-flex items-center gap-2 font-medium text-slate-100">
            <FiMail className="h-3 w-3 text-rose-400" />
            <span>Email:</span>
          </span>{' '}
          <a
            className="text-slate-200 underline decoration-slate-600 underline-offset-4 transition-all duration-200 hover:text-rose-200 hover:decoration-rose-500 hover-lift group-hover/link:text-rose-300"
            href="mailto:jayarrbinlayo@gmail.com"
          >
            jayarrbinlayo@gmail.com
          </a>
        </li>
        <li className="group/link">
          <span className="inline-flex items-center gap-2 font-medium text-slate-100">
            <FiGithub className="h-3 w-3 text-slate-400" />
            <span>GitHub:</span>
          </span>{' '}
          <a
            className="text-slate-200 underline decoration-slate-600 underline-offset-4 transition-all duration-200 hover:text-sky-200 hover:decoration-sky-500 hover-lift group-hover/link:text-sky-300"
            href="https://github.com/Etarrius"
            target="_blank"
            rel="noreferrer"
          >
            github.com/Etarrius
          </a>
        </li>
      </ul>
    </div>
  </section>
)

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100 transition-all duration-500 overflow-hidden">
      {/* Enhanced animated background elements */}
      <div className="pointer-events-none absolute inset-0">
        {/* Primary gradient orbs */}
        <div className="absolute top-[-20rem] left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-gradient-to-r from-sky-500/30 via-cyan-400/20 to-blue-500/30 blur-[120px] animate-pulse-glow" />
        <div className="absolute top-1/4 right-[-12rem] h-80 w-80 rounded-full bg-gradient-to-br from-purple-500/15 via-pink-500/10 to-cyan-500/15 blur-[100px] animate-float" />
        <div className="absolute bottom-1/4 left-[-10rem] h-72 w-72 rounded-full bg-gradient-to-tr from-emerald-500/12 via-teal-500/8 to-cyan-500/12 blur-[90px] animate-float" style={{ animationDelay: '2s' }} />

        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-10 h-2 w-2 rounded-full bg-sky-400/60 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }} />
        <div className="absolute top-40 right-20 h-1 w-1 rounded-full bg-cyan-400/80 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }} />
        <div className="absolute top-60 left-1/4 h-1.5 w-1.5 rounded-full bg-purple-400/50 animate-bounce" style={{ animationDelay: '2s', animationDuration: '3.5s' }} />
        <div className="absolute bottom-40 right-1/3 h-1 w-1 rounded-full bg-pink-400/70 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4.5s' }} />

        {/* Animated grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="h-full w-full bg-[linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse" />
        </div>
      </div>

      {/* Enhanced header with glassmorphism */}
      <header className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-950/40 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 shadow-lg shadow-slate-900/20">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="relative h-8 w-8 rounded-xl overflow-hidden shadow-lg shadow-sky-500/50">
              <img
                src={profilePic}
                alt="Profile"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-400/40 via-cyan-300/30 to-slate-500/40" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-sky-400 to-cyan-300 opacity-50 blur-sm animate-pulse" />
            </div>
            <div className="text-sm font-semibold sm:text-base bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
              Eduard P. Binlayo Jr. • Portfolio
            </div>
          </div>
          <div className="flex items-center gap-3">
            <nav className="hidden gap-5 text-xs font-medium text-slate-300 sm:flex sm:text-sm">
              <Link
                to="/about"
                onClick={handleNavClick}
                className={`border-b-2 pb-0.5 transition-colors ${
                  location.pathname === '/about' || location.pathname === '/'
                    ? 'border-sky-400 text-sky-100'
                    : 'border-transparent hover:border-sky-400 hover:text-sky-100'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <FiUser className="h-4 w-4" />
                  <span>About</span>
                </span>
              </Link>
              <Link
                to="/skills"
                onClick={handleNavClick}
                className={`border-b-2 pb-0.5 transition-colors ${
                  location.pathname === '/skills'
                    ? 'border-sky-400 text-sky-100'
                    : 'border-transparent hover:border-sky-400 hover:text-sky-100'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <FiCode className="h-4 w-4" />
                  <span>Skills</span>
                </span>
              </Link>
              <Link
                to="/projects"
                onClick={handleNavClick}
                className={`border-b-2 pb-0.5 transition-colors ${
                  location.pathname === '/projects'
                    ? 'border-sky-400 text-sky-100'
                    : 'border-transparent hover:border-sky-400 hover:text-sky-100'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <FiFolder className="h-4 w-4" />
                  <span>Projects</span>
                </span>
              </Link>
              <Link
                to="/reflection"
                onClick={handleNavClick}
                className={`border-b-2 pb-0.5 transition-colors ${
                  location.pathname === '/reflection'
                    ? 'border-sky-400 text-sky-100'
                    : 'border-transparent hover:border-sky-400 hover:text-sky-100'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <FiBook className="h-4 w-4" />
                  <span>Reflection</span>
                </span>
              </Link>
              <Link
                to="/contact"
                onClick={handleNavClick}
                className={`border-b-2 pb-0.5 transition-colors ${
                  location.pathname === '/contact'
                    ? 'border-sky-400 text-sky-100'
                    : 'border-transparent hover:border-sky-400 hover:text-sky-100'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <FiMail className="h-4 w-4" />
                  <span>Contact</span>
                </span>
              </Link>
            </nav>

            {/* hamburger for mobile */}
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 text-slate-200 shadow-sm shadow-slate-900 sm:hidden"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="sr-only">Toggle navigation</span>
              <div className="space-y-1.5">
                <span
                  className={`block h-0.5 w-4 rounded-full bg-current transition-transform ${
                    menuOpen ? 'translate-y-1 rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 rounded-full bg-current transition-opacity ${
                    menuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 rounded-full bg-current transition-transform ${
                    menuOpen ? '-translate-y-1 -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* mobile menu overlay */}
        {menuOpen && (
          <div className="border-t border-slate-800 bg-slate-950/95 sm:hidden">
            <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-4 text-sm text-slate-200">
              <Link
                to="/about"
                onClick={handleNavClick}
                className={`text-left py-1 ${
                  location.pathname === '/about' || location.pathname === '/' ? 'text-sky-300' : 'hover:text-sky-200'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <FiUser className="h-4 w-4" />
                  <span>About</span>
                </span>
              </Link>
              <Link
                to="/skills"
                onClick={handleNavClick}
                className={`text-left py-1 ${
                  location.pathname === '/skills' ? 'text-sky-300' : 'hover:text-sky-200'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <FiCode className="h-4 w-4" />
                  <span>Skills</span>
                </span>
              </Link>
              <Link
                to="/projects"
                onClick={handleNavClick}
                className={`text-left py-1 ${
                  location.pathname === '/projects' ? 'text-sky-300' : 'hover:text-sky-200'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <FiFolder className="h-4 w-4" />
                  <span>Projects</span>
                </span>
              </Link>
              <Link
                to="/reflection"
                onClick={handleNavClick}
                className={`text-left py-1 ${
                  location.pathname === '/reflection' ? 'text-sky-300' : 'hover:text-sky-200'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <FiBook className="h-4 w-4" />
                  <span>Reflection</span>
                </span>
              </Link>
              <Link
                to="/contact"
                onClick={handleNavClick}
                className={`text-left py-1 ${
                  location.pathname === '/contact' ? 'text-sky-300' : 'hover:text-sky-200'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <FiMail className="h-4 w-4" />
                  <span>Contact</span>
                </span>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-16 px-6 pb-16 pt-10 sm:gap-20">
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/reflection" element={<Reflection />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="relative border-t border-slate-900/60 px-6 py-6 text-center text-[11px] text-slate-500 animate-fade-in backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-900/20 to-transparent" />
        <div className="relative">
          <p className="bg-gradient-to-r from-slate-500 to-slate-400 bg-clip-text text-transparent">
            © 2026 Eduard P. Binlayo Jr. • Built for IPT Activity 1 – Student Web Portfolio
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
