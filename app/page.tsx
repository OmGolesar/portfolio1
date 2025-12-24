"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { EXPERIENCES, OPEN_SOURCE, PROJECTS, SITE_CONFIG, UPDATES } from "./data";
import { ArrowUpRight, Star } from "lucide-react";
import IDCard from "@/components/id-card";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.main
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-20 selection:bg-zinc-800 selection:text-white relative"
    >
      {/* Header */}
      <motion.section variants={item} className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-white mb-6">
          Om Golesar
        </h1>
        <div className="flex items-center gap-2 text-sm text-zinc-100">
          {SITE_CONFIG.socials.map((social, idx) => (
            <div key={social.name} className="flex items-center gap-2">
              <Link
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline hover:text-white transition-colors"
              >
                {social.name}
              </Link>
              {idx < SITE_CONFIG.socials.length - 1 && (
                <span className="text-zinc-600">/</span>
              )}
            </div>
          ))}
        </div>
      </motion.section>

      {/* Experience */}
      <motion.section variants={item} className="space-y-8">
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Experiences
        </h2>
        <div className="space-y-8">
          {EXPERIENCES.map((exp, i) => (
            <div key={i} className="flex items-start justify-between group">
              <div className="flex gap-4">
                <div className="h-10 w-10 shrink-0 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400 overflow-hidden ring-1 ring-zinc-800">
                  {/* Placeholder for Logo - Using First Letter if no image */}
                  {exp.company[0]}
                </div>
                <div>
                  <h3 className="text-sm font-medium text-zinc-100 leading-none mb-1.5">
                    {exp.company}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-none">{exp.role}</p>
                </div>
              </div>
              <span className="text-xs text-zinc-500 tabular-nums">{exp.date}</span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Things I Made (Updates) */}
      <motion.section variants={item} className="space-y-8">
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Things I Made
        </h2>
        <div className="space-y-6">
          {UPDATES.map((update, i) => (
            <div key={i} className="flex gap-6 md:gap-8">
              <span className="shrink-0 text-sm text-zinc-500 w-12">{update.date}</span>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
                {update.content}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Projects */}
      <motion.section variants={item} className="space-y-8">
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Apps
        </h2>
        <div className="grid gap-4">
          {PROJECTS.map((project, i) => (
            <Link
              key={i}
              href={project.href}
              target="_blank"
              className="group block p-4 -mx-4 rounded-xl transition-all hover:bg-zinc-900/50"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-medium text-zinc-100 group-hover:text-white">
                  {project.title}
                </span>
                <ArrowUpRight
                  size={14}
                  className="text-zinc-500 opacity-0 -translate-y-1 translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0"
                />
              </div>
              <p className="text-sm text-zinc-400 mb-3">{project.description}</p>
              <div className="flex gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </motion.section>

      {/* Open Source */}
      <motion.section variants={item} className="space-y-8">
        <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Open Source
        </h2>
        <div className="grid gap-4">
          {OPEN_SOURCE.map((repo, i) => (
            <Link
              key={i}
              href={repo.href}
              target="_blank"
              className="group block p-4 -mx-4 rounded-xl transition-all hover:bg-zinc-900/50"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-zinc-100 group-hover:text-white">
                    {repo.title}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-zinc-500 opacity-0 -translate-y-1 translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0"
                  />
                </div>
                <div className="flex items-center gap-1 text-xs text-zinc-500">
                  <Star size={12} fill="currentColor" />
                  <span>{repo.stars}</span>
                </div>
              </div>

              <p className="text-sm text-zinc-400 mb-3">{repo.description}</p>
              <div className="flex gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-300">
                  {repo.language}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </motion.section>
    </motion.main>
  );
}
