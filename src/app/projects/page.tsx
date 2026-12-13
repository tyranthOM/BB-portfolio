"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PROJECTS, PERSONAL_INFO, type Project } from "@/data/projects";
import { ProjectMediaWindow } from "@/components/projects/ProjectMediaWindow";
import { ExternalLink, ArrowUpRight, Eye, ChevronDown, Check, Copy } from "lucide-react";

function ShowcaseRow({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!project.installCmd) return;
    try {
      await navigator.clipboard.writeText(project.installCmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <article className="py-12 border-b border-border last:border-b-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left Column: Details, Command Box, Expandable Breakdown, Links */}
      <div className="lg:col-span-6 space-y-4">
        <p className="font-mono text-xs text-muted-foreground">
          {project.stack.slice(0, 5).join(" · ")}
        </p>

        <h2 className="text-2xl sm:text-3xl font-syne font-bold text-foreground tracking-tight">
          <Link
            href={`/projects/${project.slug}`}
            className="hover:text-secondary transition-colors"
          >
            {project.title}
          </Link>
        </h2>

        <p className="text-sm sm:text-base text-muted-foreground font-sans leading-relaxed">
          {project.oneLiner} {project.solution}
        </p>

        {project.installCmd && (
          <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 border border-border bg-card font-mono text-xs text-foreground rounded-sm">
            <span className="truncate">{project.installCmd}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-secondary shrink-0 cursor-pointer"
              aria-label={`Copy command for ${project.title}`}
            >
              {copied ? <Check className="w-3.5 h-3.5 text-secondary" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "copied" : "copy"}</span>
            </button>
          </div>
        )}

        {project.highlights && project.highlights.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.highlights.map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 text-[11px] font-mono border border-border bg-muted/40 text-muted-foreground rounded-sm"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        <div>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-border bg-card hover:border-secondary/60 text-xs font-mono text-foreground rounded-sm transition-colors cursor-pointer"
            aria-expanded={expanded}
          >
            <span>What&apos;s inside</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${expanded ? "rotate-180" : ""}`}
            />
          </button>

          {expanded && (
            <div className="mt-3 p-4 border border-border bg-card/70 space-y-2.5 text-xs text-muted-foreground leading-relaxed rounded-sm">
              <p>
                <strong className="text-foreground">Problem:</strong> {project.problem}
              </p>
              {project.keyDecisions && (
                <p>
                  <strong className="text-foreground">Key decisions:</strong> {project.keyDecisions}
                </p>
              )}
              <p>
                <strong className="text-foreground">Result:</strong> {project.result}
              </p>
            </div>
          )}
        </div>

        {/* Stack Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[10px] font-mono border border-border bg-background text-muted-foreground rounded-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="pt-2 flex flex-wrap items-center gap-4 font-mono text-xs">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-foreground hover:text-secondary underline underline-offset-4 transition-colors"
          >
            Case study
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          {project.slug === "bridge-it" && (
            <Link
              href={`/projects/${project.slug}#dbt-paper`}
              className="inline-flex items-center gap-1 text-secondary hover:underline underline-offset-4 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              Research paper
            </Link>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
            >
              GitHub source
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-secondary font-semibold hover:underline underline-offset-4 transition-colors"
            >
              Live demo
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Right Column: Video + CLI Window */}
      <div className="lg:col-span-6">
        <ProjectMediaWindow
          windowTitle={project.windowTitle || `${project.slug} // demo`}
          videoUrl={project.videoUrl}
          lightVideoUrl={project.lightVideoUrl}
          darkVideoUrl={project.darkVideoUrl}
          introUrl={project.introUrl}
          docPreview={project.docPreview}
          videoBadge={project.videoBadge}
          cliLines={project.cliLines}
        />
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<"ALL" | "AI" | "WEB" | "SYSTEMS">("ALL");

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === "ALL") return true;
    if (filter === "AI") return p.category === "AI";
    if (filter === "WEB") return p.category === "Web";
    if (filter === "SYSTEMS") return p.category === "Systems";
    return true;
  });

  return (
    <>
      <Navbar />

      <main className="flex-1 pt-32 pb-24 grid-bg">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-4 pb-6 border-b border-border">
            <div>
              <span className="mono-tag block mb-1">[ PRODUCT &amp; SYSTEMS ARCHIVE ]</span>
              <h1 className="text-4xl sm:text-5xl font-syne font-extrabold uppercase text-foreground">
                PROJECTS
              </h1>
              <p className="mt-2 text-sm text-muted-foreground font-mono">
                Showing: {filter} ({filteredProjects.length} of {PROJECTS.length})
              </p>
            </div>

            {/* Filter Tabs: All / AI / Web / Systems */}
            <div className="mt-6 md:mt-0 flex flex-wrap gap-1 p-1 border border-border bg-card">
              {(["ALL", "AI", "WEB", "SYSTEMS"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    filter === tab
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* 2-Column Split Showcase Rows */}
          <div>
            {filteredProjects.map((project) => (
              <ShowcaseRow key={project.slug} project={project} />
            ))}
          </div>

          {/* Earlier hardware work note */}
          <div className="mt-8 p-4 border border-border bg-card text-xs font-mono text-muted-foreground flex items-center justify-between">
            <span>{PERSONAL_INFO.earlierHardwareNote}</span>
            <span className="mono-tag text-[10px] hidden sm:inline">// HARDWARE LABS</span>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
