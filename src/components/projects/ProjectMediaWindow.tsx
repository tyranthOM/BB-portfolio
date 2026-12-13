"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Play, Terminal, RotateCcw, Sparkles, FileText, ExternalLink } from "lucide-react";
import { BridgeItLogo } from "@/components/ui/BrandLogos";

interface DocPreview {
  subtitle: string;
  title: string;
  meta: string;
  href: string;
}

interface ProjectMediaWindowProps {
  windowTitle: string;
  videoUrl?: string;
  introUrl?: string;
  docPreview?: DocPreview;
  videoBadge?: string;
  cliLines?: string[];
  compact?: boolean;
}

type WindowTab = "video" | "intro" | "doc" | "cli";

function ScaledIntroFrame({ url, title }: { url: string; title: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.24);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 1280);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={boxRef} className="w-full h-full relative overflow-hidden bg-[#07090d]">
      <iframe
        key={url}
        src={url}
        title={title}
        loading="lazy"
        style={{
          width: 1280,
          height: 720,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        className="border-0 pointer-events-none block"
      />
    </div>
  );
}

export function ProjectMediaWindow({
  windowTitle,
  videoUrl,
  introUrl,
  docPreview,
  videoBadge,
  cliLines = [],
  compact = false,
}: ProjectMediaWindowProps) {
  const defaultTab: WindowTab = videoUrl
    ? "video"
    : introUrl
      ? "intro"
      : docPreview
        ? "doc"
        : "cli";

  const [tab, setTab] = useState<WindowTab>(defaultTab);
  const [replayKey, setReplayKey] = useState(0);

  const bodyHeightClass = compact ? "h-[204px]" : "aspect-video";

  return (
    <div className="border border-border bg-[#0b0e14] text-slate-100 rounded-sm overflow-hidden shadow-sm">
      {/* Window Header Bar */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-slate-800 bg-[#10141d]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2 h-2 inline-block bg-[#ef4444]" />
            <span className="w-2 h-2 inline-block bg-[#f59e0b]" />
            <span className="w-2 h-2 inline-block bg-[#10b981]" />
          </div>
          <span className="font-mono text-[10px] sm:text-[11px] text-slate-400 truncate">
            {windowTitle}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {videoUrl && (
            <button
              type="button"
              onClick={() => setTab("video")}
              className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] border rounded-sm transition-colors cursor-pointer ${
                tab === "video"
                  ? "bg-secondary text-white border-secondary font-semibold"
                  : "bg-[#151a24] text-slate-300 border-slate-700 hover:border-slate-500"
              }`}
            >
              <Play className="w-2.5 h-2.5 fill-current" />
              Video
            </button>
          )}
          {introUrl && (
            <button
              type="button"
              onClick={() => setTab("intro")}
              className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] border rounded-sm transition-colors cursor-pointer ${
                tab === "intro"
                  ? "bg-secondary text-white border-secondary font-semibold"
                  : "bg-[#151a24] text-slate-300 border-slate-700 hover:border-slate-500"
              }`}
            >
              <Sparkles className="w-2.5 h-2.5" />
              Intro
            </button>
          )}
          {docPreview && (
            <button
              type="button"
              onClick={() => setTab("doc")}
              className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] border rounded-sm transition-colors cursor-pointer ${
                tab === "doc"
                  ? "bg-secondary text-white border-secondary font-semibold"
                  : "bg-[#151a24] text-slate-300 border-slate-700 hover:border-slate-500"
              }`}
            >
              <FileText className="w-2.5 h-2.5" />
              Paper
            </button>
          )}
          <button
            type="button"
            onClick={() => setTab("cli")}
            className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] border rounded-sm transition-colors cursor-pointer ${
              tab === "cli"
                ? "bg-secondary text-white border-secondary font-semibold"
                : "bg-[#151a24] text-slate-300 border-slate-700 hover:border-slate-500"
            }`}
          >
            <Terminal className="w-2.5 h-2.5" />
            CLI
          </button>
          {!compact && videoBadge && (
            <span className="hidden sm:inline-block px-2 py-1 font-mono text-[10px] text-slate-400 border border-slate-800 bg-[#0d1118] rounded-sm">
              {videoBadge}
            </span>
          )}
        </div>
      </div>

      {/* Window Body with Uniform Height */}
      {tab === "video" && videoUrl ? (
        <div>
          <div className={`${bodyHeightClass} w-full bg-black`}>
            <video
              key={videoUrl}
              src={videoUrl}
              controls
              playsInline
              preload="metadata"
              controlsList="nodownload"
              className="w-full h-full object-contain bg-black"
            />
          </div>
          <div className="flex items-center justify-between px-3 py-2 border-t border-slate-800/80 bg-[#0d1118] font-mono text-[10px] text-slate-400">
            <span>Live promo demo</span>
            <button
              type="button"
              onClick={() => setTab("cli")}
              className="text-secondary hover:underline cursor-pointer"
            >
              switch to CLI
            </button>
          </div>
        </div>
      ) : tab === "intro" && introUrl ? (
        <div>
          <div className={`${bodyHeightClass} w-full bg-black`}>
            <ScaledIntroFrame url={introUrl} title={`${windowTitle} interactive intro`} />
          </div>
          <div className="flex items-center justify-between px-3 py-2 border-t border-slate-800/80 bg-[#0d1118] font-mono text-[10px] text-slate-400">
            <span>Interactive 60fps intro</span>
            <a
              href={introUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-secondary hover:underline"
            >
              open full screen
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>
      ) : tab === "doc" && docPreview ? (
        <div>
          <div
            className={`${bodyHeightClass} w-full p-3.5 sm:p-4 bg-[#0b1018] flex flex-col justify-between overflow-hidden`}
          >
            <div className="flex items-start gap-3">
              <div className="shrink-0">
                <BridgeItLogo size={compact ? 38 : 44} />
              </div>
              <div className="min-w-0">
                <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  {docPreview.subtitle}
                </span>
                <h4 className="mt-0.5 font-syne font-bold text-sm sm:text-base text-slate-100 leading-snug line-clamp-2">
                  {docPreview.title}
                </h4>
              </div>
            </div>

            <p className="font-mono text-[10px] sm:text-[11px] text-slate-400 leading-snug line-clamp-2">
              {docPreview.meta}
            </p>

            <div>
              <Link
                href={docPreview.href}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-secondary/60 bg-secondary/15 text-emerald-300 font-mono text-[11px] font-semibold hover:bg-secondary/25 rounded-sm transition-colors"
              >
                <FileText className="w-3 h-3" />
                Read Research Paper
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-between px-3 py-2 border-t border-slate-800/80 bg-[#0d1118] font-mono text-[10px] text-slate-400">
            <span>Govt. of India DBT submission</span>
            <button
              type="button"
              onClick={() => setTab("cli")}
              className="text-secondary hover:underline cursor-pointer"
            >
              view specs
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div
            key={replayKey}
            className={`${bodyHeightClass} p-3.5 sm:p-4 font-mono text-[11px] sm:text-xs leading-relaxed space-y-1.5 overflow-y-auto overflow-x-hidden`}
          >
            {cliLines.length > 0 ? (
              cliLines.map((line, i) => {
                const isCmd = line.startsWith("$");
                const isArrow = line.startsWith("->");
                return (
                  <div
                    key={i}
                    className={`break-words ${
                      isCmd
                        ? "text-slate-100"
                        : isArrow
                          ? "text-emerald-400"
                          : "text-amber-300"
                    }`}
                  >
                    {line}
                  </div>
                );
              })
            ) : (
              <div className="text-slate-400">$ Ready</div>
            )}
          </div>
          <div className="flex items-center justify-between px-3 py-2 border-t border-slate-800/80 bg-[#0d1118] font-mono text-[10px] text-slate-400">
            <span>based on project README</span>
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="inline-flex items-center gap-1 text-amber-400 hover:underline cursor-pointer"
            >
              <RotateCcw className="w-2.5 h-2.5" />
              replay
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
