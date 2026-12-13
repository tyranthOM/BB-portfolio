"use client";

import React, { useState } from "react";
import { Play, Terminal, RotateCcw } from "lucide-react";

interface ProjectMediaWindowProps {
  windowTitle: string;
  videoUrl?: string;
  videoBadge?: string;
  cliLines?: string[];
  compact?: boolean;
}

export function ProjectMediaWindow({
  windowTitle,
  videoUrl,
  videoBadge,
  cliLines = [],
  compact = false,
}: ProjectMediaWindowProps) {
  const [tab, setTab] = useState<"video" | "cli">(videoUrl ? "video" : "cli");
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="border border-border bg-[#0b0e14] text-slate-100 rounded-sm overflow-hidden shadow-sm">
      {/* Window Header Bar */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-slate-800 bg-[#10141d]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 inline-block bg-[#ef4444] rounded-none" />
            <span className="w-2.5 h-2.5 inline-block bg-[#f59e0b] rounded-none" />
            <span className="w-2.5 h-2.5 inline-block bg-[#10b981] rounded-none" />
          </div>
          <span className="font-mono text-[11px] text-slate-400 truncate">
            {windowTitle}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {videoUrl && (
            <button
              type="button"
              onClick={() => setTab("video")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] border rounded-sm transition-colors cursor-pointer ${
                tab === "video"
                  ? "bg-secondary text-white border-secondary font-semibold"
                  : "bg-[#151a24] text-slate-300 border-slate-700 hover:border-slate-500"
              }`}
            >
              <Play className="w-2.5 h-2.5 fill-current" />
              Video
            </button>
          )}
          <button
            type="button"
            onClick={() => setTab("cli")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[11px] border rounded-sm transition-colors cursor-pointer ${
              tab === "cli"
                ? "bg-secondary text-white border-secondary font-semibold"
                : "bg-[#151a24] text-slate-300 border-slate-700 hover:border-slate-500"
            }`}
          >
            <Terminal className="w-2.5 h-2.5" />
            CLI
          </button>
          {videoBadge && (
            <span className="hidden sm:inline-block px-2 py-1 font-mono text-[10px] text-slate-400 border border-slate-800 bg-[#0d1118] rounded-sm">
              {videoBadge}
            </span>
          )}
        </div>
      </div>

      {/* Media or CLI Body */}
      {tab === "video" && videoUrl ? (
        <div className="bg-black">
          <div className={compact ? "aspect-video w-full" : "aspect-video w-full"}>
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
          <div className="flex items-center justify-between px-3.5 py-2 border-t border-slate-800/80 bg-[#0d1118] font-mono text-[10px] text-slate-400">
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
      ) : (
        <div>
          <div
            key={replayKey}
            className={`p-4 font-mono text-xs leading-relaxed space-y-1.5 overflow-x-auto ${
              compact ? "min-h-[156px]" : "min-h-[210px]"
            }`}
          >
            {cliLines.length > 0 ? (
              cliLines.map((line, i) => {
                const isCmd = line.startsWith("$");
                const isArrow = line.startsWith("->");
                return (
                  <div
                    key={i}
                    className={
                      isCmd
                        ? "text-slate-100"
                        : isArrow
                          ? "text-emerald-400"
                          : "text-amber-300"
                    }
                  >
                    {line}
                  </div>
                );
              })
            ) : (
              <div className="text-slate-400">$ Ready</div>
            )}
          </div>
          <div className="flex items-center justify-between px-3.5 py-2 border-t border-slate-800/80 bg-[#0d1118] font-mono text-[10px] text-slate-400">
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
