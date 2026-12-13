"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Play, Terminal, RotateCcw, Sparkles, FileText, ExternalLink, Sun, Moon } from "lucide-react";
import { BridgeItLogo } from "@/components/ui/BrandLogos";
import { useTheme } from "@/components/theme/ThemeProvider";

interface DocPreview {
  subtitle: string;
  title: string;
  meta: string;
  href: string;
}

interface ProjectMediaWindowProps {
  windowTitle: string;
  videoUrl?: string;
  lightVideoUrl?: string;
  darkVideoUrl?: string;
  introUrl?: string;
  docPreview?: DocPreview;
  videoBadge?: string;
  cliLines?: string[];
  compact?: boolean;
}

type WindowTab = "video" | "intro" | "doc" | "cli";

export function ProjectMediaWindow({
  windowTitle,
  videoUrl,
  lightVideoUrl,
  darkVideoUrl,
  introUrl,
  docPreview,
  videoBadge,
  cliLines = [],
  compact = false,
}: ProjectMediaWindowProps) {
  const { theme } = useTheme();
  const [overrideTheme, setOverrideTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    setOverrideTheme(null);
  }, [theme]);

  const activeTheme: "light" | "dark" =
    overrideTheme ?? (theme === "dark" ? "dark" : "light");
  const isLight = activeTheme === "light";

  const activeVideoUrl =
    isLight && lightVideoUrl
      ? lightVideoUrl
      : !isLight && darkVideoUrl
        ? darkVideoUrl
        : videoUrl;

  const defaultTab: WindowTab = activeVideoUrl
    ? "video"
    : introUrl
      ? "intro"
      : docPreview
        ? "doc"
        : "cli";

  const [tab, setTab] = useState<WindowTab>(defaultTab);
  const [replayKey, setReplayKey] = useState(0);

  const bodyHeightClass = compact ? "h-[204px]" : "aspect-video";

  const frameClass = isLight
    ? "border-slate-200 bg-white text-slate-900"
    : "border-slate-800 bg-[#0b0e14] text-slate-100";
  const barClass = isLight
    ? "border-slate-200 bg-[#f4f6f8]"
    : "border-slate-800 bg-[#10141d]";
  const titleClass = isLight ? "text-slate-600" : "text-slate-400";
  const inactiveTabClass = isLight
    ? "bg-white text-slate-700 border-slate-300 hover:border-slate-400"
    : "bg-[#151a24] text-slate-300 border-slate-700 hover:border-slate-500";
  const footerClass = isLight
    ? "border-slate-200 bg-[#f8fafc] text-slate-500"
    : "border-slate-800/80 bg-[#0d1118] text-slate-400";

  return (
    <div className={`border rounded-sm overflow-hidden shadow-sm transition-colors ${frameClass}`}>
      {/* Window Header Bar */}
      <div className={`flex items-center justify-between gap-2 px-3 py-2 border-b transition-colors ${barClass}`}>
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2 h-2 inline-block bg-[#ef4444]" />
            <span className="w-2 h-2 inline-block bg-[#f59e0b]" />
            <span className="w-2 h-2 inline-block bg-[#10b981]" />
          </div>
          <span className={`font-mono text-[10px] sm:text-[11px] truncate ${titleClass}`}>
            {windowTitle}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {activeVideoUrl && (
            <button
              type="button"
              onClick={() => setTab("video")}
              className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] border rounded-sm transition-colors cursor-pointer ${
                tab === "video"
                  ? "bg-secondary text-white border-secondary font-semibold"
                  : inactiveTabClass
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
                  : inactiveTabClass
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
                  : inactiveTabClass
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
                : inactiveTabClass
            }`}
          >
            <Terminal className="w-2.5 h-2.5" />
            CLI
          </button>

          {/* Per-window custom Light/Dark toggle */}
          <button
            type="button"
            onClick={() => setOverrideTheme(isLight ? "dark" : "light")}
            className={`inline-flex items-center justify-center w-6 h-6 border rounded-sm transition-colors cursor-pointer ${inactiveTabClass}`}
            aria-label={`Switch media window to ${isLight ? "dark" : "light"} theme`}
            title={`Switch frame to ${isLight ? "Dark" : "Light"} theme`}
          >
            {isLight ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3 text-amber-400" />}
          </button>

          {!compact && videoBadge && (
            <span
              className={`hidden sm:inline-block px-2 py-1 font-mono text-[10px] border rounded-sm ${
                isLight
                  ? "text-slate-600 border-slate-200 bg-white"
                  : "text-slate-400 border-slate-800 bg-[#0d1118]"
              }`}
            >
              {videoBadge}
            </span>
          )}
        </div>
      </div>

      {/* Window Body with Uniform Height */}
      {tab === "video" && activeVideoUrl ? (
        <div>
          <div className={`${bodyHeightClass} w-full ${isLight ? "bg-[#f4f5f2]" : "bg-black"}`}>
            <video
              key={activeVideoUrl}
              src={activeVideoUrl}
              controls
              playsInline
              preload="metadata"
              controlsList="nodownload"
              className={`w-full h-full object-contain ${isLight ? "bg-[#f4f5f2]" : "bg-black"}`}
            />
          </div>
          <div className={`flex items-center justify-between px-3 py-2 border-t font-mono text-[10px] ${footerClass}`}>
            <span>Live promo demo ({activeTheme})</span>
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
          <div
            className={`${bodyHeightClass} w-full relative overflow-hidden ${
              isLight ? "bg-slate-100" : "bg-[#07090d]"
            }`}
          >
            <iframe
              key={introUrl}
              src={introUrl}
              title={`${windowTitle} interactive intro`}
              loading="lazy"
              scrolling="no"
              className="w-full h-full border-0 block"
            />
          </div>
          <div className={`flex items-center justify-between px-3 py-2 border-t font-mono text-[10px] ${footerClass}`}>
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
            className={`${bodyHeightClass} w-full p-3.5 sm:p-5 flex flex-col items-center justify-between text-center overflow-hidden ${
              isLight ? "bg-[#fafaf8] text-slate-900" : "bg-[#0d121b] text-slate-100"
            }`}
          >
            <div className="w-full max-w-md space-y-1">
              <div className="flex items-center justify-center gap-2">
                <BridgeItLogo size={compact ? 22 : 26} />
                <h4 className="font-playfair italic font-bold text-lg sm:text-xl tracking-tight">
                  Bridge IT
                </h4>
              </div>
              <p className={`font-playfair italic text-[11px] sm:text-xs ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                Restructuring Rural Economics Through Digital Empowerment
              </p>
              <div className={`mx-auto w-24 border-t pt-1 ${isLight ? "border-slate-400" : "border-slate-700"}`} />
              <p className={`font-sans text-[10px] sm:text-[11px] font-semibold ${isLight ? "text-slate-800" : "text-slate-200"}`}>
                Research Proposal Submitted to Department of Biotechnology (DBT), Govt. of India
              </p>
            </div>

            <div className={`text-[10px] font-sans leading-snug space-y-0.5 ${isLight ? "text-slate-600" : "text-slate-400"}`}>
              <p>
                <strong className={isLight ? "text-slate-800" : "text-slate-200"}>Institution:</strong> Shah &amp; Anchor Kutchhi Engineering College (SAKEC), Mumbai
              </p>
              <p className="hidden sm:block">
                <strong className={isLight ? "text-slate-800" : "text-slate-200"}>Principal Investigators:</strong> Dr. Asha Durafe · Ms. SivaNaga Sowjanya Reddy
              </p>
              <p>
                <strong className={isLight ? "text-slate-900" : "text-white"}>Researcher:</strong>{" "}
                <span className="font-semibold text-secondary">Om Bhalerao</span>
              </p>
            </div>

            <div>
              <Link
                href={docPreview.href}
                className="inline-flex items-center gap-1.5 px-3 py-1 border border-secondary bg-secondary text-white font-mono text-[10px] sm:text-[11px] font-semibold hover:opacity-90 rounded-sm transition-opacity"
              >
                <FileText className="w-3 h-3" />
                Read Proposal Paper
              </Link>
            </div>
          </div>
          <div className={`flex items-center justify-between px-3 py-2 border-t font-mono text-[10px] ${footerClass}`}>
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
            className={`${bodyHeightClass} p-3.5 sm:p-4 font-mono text-[11px] sm:text-xs leading-relaxed space-y-1.5 overflow-y-auto overflow-x-hidden ${
              isLight ? "bg-[#fbfbfa]" : "bg-[#0b0e14]"
            }`}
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
                        ? isLight
                          ? "text-slate-900 font-medium"
                          : "text-slate-100"
                        : isArrow
                          ? isLight
                            ? "text-[#0d7a68] font-medium"
                            : "text-emerald-400"
                          : isLight
                            ? "text-amber-700"
                            : "text-amber-300"
                    }`}
                  >
                    {line}
                  </div>
                );
              })
            ) : (
              <div className={isLight ? "text-slate-500" : "text-slate-400"}>$ Ready</div>
            )}
          </div>
          <div className={`flex items-center justify-between px-3 py-2 border-t font-mono text-[10px] ${footerClass}`}>
            <span>based on project README</span>
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className={`inline-flex items-center gap-1 hover:underline cursor-pointer ${
                isLight ? "text-amber-700" : "text-amber-400"
              }`}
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
