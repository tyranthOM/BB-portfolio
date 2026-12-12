"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Briefcase, ExternalLink, Globe, Plus } from "lucide-react";
import { COMMERCIAL_BUILDS } from "@/data/projects";

function formatDomain(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function CommercialBuildsSection() {
  const liveCount = COMMERCIAL_BUILDS.filter((b) => b.status === "LIVE").length;

  return (
    <section
      id="commercial"
      className="py-20 border-b border-border bg-background relative overflow-hidden"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-border">
          <div>
            <span className="mono-tag block mb-1">
              [ 02 // COMMERCIAL BUILDS ]
            </span>
            <h2 className="text-3xl sm:text-4xl font-syne font-extrabold uppercase text-foreground">
              SHIPPED{" "}
              <span className="font-playfair italic font-normal text-secondary lowercase">
                client &amp; commercial work
              </span>
            </h2>
            <p className="mt-2 text-xs font-mono text-muted-foreground">
              // Production websites, revenue-generating apps, and paid client deployments ({liveCount} live).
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

        {/* Commercial Builds Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMMERCIAL_BUILDS.map((build, idx) => {
            if (build.status === "PENDING_LINK") {
              return (
                <div
                  key={build.id}
                  className="flex flex-col justify-between border border-dashed border-border bg-card/40 p-6 opacity-80"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="mono-tag text-[10px] px-2 py-0.5 border border-dashed border-border text-muted-foreground">
                        SLOT 0{idx + 1} // {build.engagementType}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {build.year}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <Plus className="w-4 h-4 text-secondary" />
                      <h3 className="text-lg font-syne font-bold uppercase text-foreground/80">
                        {build.title}
                      </h3>
                    </div>

                    <p className="font-mono text-[11px] text-secondary/80 mb-3">
                      {build.client}
                    </p>

                    <p className="text-xs text-muted-foreground font-sans leading-relaxed">
                      {build.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-dashed border-border flex items-center justify-between text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                    <span>DROP URL IN CHAT TO PUBLISH</span>
                    <span>[ READY ]</span>
                  </div>
                </div>
              );
            }

            return (
              <article
                key={build.id}
                className="flex flex-col justify-between border border-border bg-card p-6 hover:border-secondary/60 transition-colors shadow-sm"
              >
                <div>
                  {/* Top Bar: Engagement Badge + Live Status */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="mono-tag text-[10px] px-2 py-0.5 border border-border bg-muted/60 truncate">
                      {build.engagementType}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-secondary shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                      LIVE · {build.year}
                    </span>
                  </div>

                  {/* Client Label */}
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground mb-1">
                    <Briefcase className="w-3 h-3 text-secondary" />
                    <span>{build.client}</span>
                  </div>

                  {/* Build Title */}
                  <h3 className="text-2xl font-syne font-bold uppercase text-foreground">
                    {build.liveUrl ? (
                      <a
                        href={build.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-secondary transition-colors"
                      >
                        {build.title}
                      </a>
                    ) : (
                      build.title
                    )}
                  </h3>

                  {/* Live Domain Strip */}
                  {build.liveUrl && (
                    <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 border border-border bg-background font-mono text-[11px] text-foreground/85">
                      <Globe className="w-3 h-3 text-secondary" />
                      <span>{formatDomain(build.liveUrl)}</span>
                    </div>
                  )}

                  {/* Summary */}
                  <p className="mt-3 text-xs sm:text-sm text-muted-foreground font-sans leading-relaxed">
                    {build.summary}
                  </p>

                  {/* Commercial Impact Highlight */}
                  {build.impact && (
                    <div className="mt-4 p-2.5 border-l-2 border-secondary bg-secondary/10 font-mono text-[11px] text-foreground font-medium">
                      {build.impact}
                    </div>
                  )}

                  {/* Stack Pills */}
                  <div className="mt-4 pt-3 border-t border-border flex flex-wrap gap-1.5">
                    {build.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[10px] font-mono border border-border bg-background text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center gap-2">
                  {build.liveUrl && (
                    <a
                      href={build.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 border border-primary bg-primary text-primary-foreground font-mono text-[11px] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity text-center"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      VISIT LIVE SITE
                    </a>
                  )}

                  {build.caseStudySlug && (
                    <Link
                      href={`/projects/${build.caseStudySlug}`}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-3 border border-border bg-muted/50 hover:bg-muted text-foreground font-mono text-[11px] font-bold uppercase tracking-wider text-center transition-colors"
                    >
                      CASE STUDY
                      <ArrowUpRight className="w-3.5 h-3.5 text-secondary" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
