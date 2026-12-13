"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { COMMERCIAL_BUILDS } from "@/data/projects";
import { ProjectMediaWindow } from "@/components/projects/ProjectMediaWindow";

function formatDomain(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function CommercialBuildsSection() {
  return (
    <section
      id="commercial"
      className="scroll-mt-28 py-20 border-b border-border bg-background"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Clean Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-5 border-b border-border">
          <div>
            <span className="mono-tag block mb-1.5">
              [ 02 // COMMERCIAL BUILDS ]
            </span>
            <h2 className="text-3xl sm:text-4xl font-syne font-extrabold uppercase text-foreground">
              SHIPPED{" "}
              <span className="font-playfair italic font-normal text-secondary lowercase">
                client &amp; commercial work
              </span>
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground font-sans max-w-xl">
              Live websites and custom operational tools built and shipped for real businesses.
            </p>
          </div>

          <Link
            href="/contact"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-secondary hover:underline"
          >
            COMMISSION A BUILD
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Clean 3-Column Commercial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {COMMERCIAL_BUILDS.map((build, idx) => (
            <article
              key={build.id}
              className="group flex flex-col border border-border bg-card p-6 hover:border-secondary/60 transition-colors"
            >
              {/* Top Details Zone - Fixed min-height aligns video windows across columns */}
              <div className="flex-1 flex flex-col lg:min-h-[258px]">
                <div className="flex items-center justify-between gap-3 text-xs font-mono text-muted-foreground pb-3 border-b border-border/70">
                  <span className="truncate">
                    <span className="text-secondary font-bold mr-2">0{idx + 1}</span>
                    {build.client}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-secondary font-semibold shrink-0">
                    <span className="w-1.5 h-1.5 bg-secondary inline-block" />
                    {build.year}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-syne font-bold text-foreground tracking-tight">
                    {build.title}
                  </h3>
                  {build.liveUrl && (
                    <a
                      href={build.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-secondary hover:underline shrink-0"
                    >
                      {formatDomain(build.liveUrl)}
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {build.engagementType}
                </p>

                <p className="mt-3 text-sm text-foreground/85 font-sans leading-relaxed line-clamp-3">
                  {build.summary}
                </p>

                {build.impact && (
                  <div className="mt-3 flex items-start gap-2 text-xs text-muted-foreground font-sans">
                    <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                    <span>{build.impact}</span>
                  </div>
                )}
              </div>

              {/* Aligned Video Window + Stack + CTA */}
              <div className="mt-5 space-y-4">
                {(build.videoUrl || build.lightVideoUrl || build.darkVideoUrl) && (
                  <ProjectMediaWindow
                    compact
                    windowTitle={build.windowTitle || build.id}
                    videoUrl={build.videoUrl}
                    lightVideoUrl={build.lightVideoUrl}
                    darkVideoUrl={build.darkVideoUrl}
                    videoBadge={build.videoBadge}
                    cliLines={build.cliLines}
                  />
                )}

                <div className="pt-3 border-t border-border/70 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] font-mono text-muted-foreground">
                    {build.stack.map((tech) => (
                      <span key={tech}>· {tech}</span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 ml-auto">
                    {build.caseStudySlug && (
                      <Link
                        href={`/projects/${build.caseStudySlug}`}
                        className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                      >
                        Case Study
                      </Link>
                    )}

                    {build.liveUrl && (
                      <a
                        href={build.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground font-mono text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                      >
                        Visit
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
