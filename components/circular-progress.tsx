"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type CircularProgressProps = {
  progress: number;
  daysLeft: number;
  daysPassed: number;
  className?: string;
};

export function CircularProgress({
  progress,
  daysLeft,
  daysPassed,
  className,
}: CircularProgressProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const radius = 104;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedProgress(progress), 150);
    return () => clearTimeout(timer);
  }, [progress]);

  const dashOffset = useMemo(
    () => circumference - (Math.max(0, Math.min(100, animatedProgress)) / 100) * circumference,
    [animatedProgress, circumference],
  );

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            "relative mx-auto flex h-[280px] w-[280px] items-center justify-center rounded-full",
            className,
          )}
        >
          <svg
            className="-rotate-90 drop-shadow-[0_0_18px_rgba(124,58,237,0.4)]"
            width="280"
            height="280"
            viewBox="0 0 280 280"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="remainRing" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7C3AED" />
                <stop offset="50%" stopColor="#22D3EE" />
                <stop offset="100%" stopColor="#EC4899" />
              </linearGradient>
            </defs>
            <circle cx="140" cy="140" r={radius} stroke="rgba(255,255,255,0.12)" strokeWidth="16" fill="none" />
            <circle
              cx="140"
              cy="140"
              r={radius}
              stroke="url(#remainRing)"
              strokeLinecap="round"
              strokeWidth="16"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: "stroke-dashoffset 1.1s ease-out" }}
            />
          </svg>

          <div className="absolute flex flex-col items-center text-center">
            <p className="text-5xl font-bold text-white">{daysLeft}</p>
            <p className="mt-1 text-sm font-medium text-slate-300">Days Left</p>
            <p className="mt-3 text-xs text-slate-400">Year Progress: {progress}% Complete</p>
            <p className="mt-1 text-xs text-slate-500">{daysPassed} days have already passed.</p>
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent className="border border-white/20 bg-[#0B0F1A] text-slate-100" sideOffset={8}>
        REMAIN recalculates this ring daily so your pacing stays visible.
      </TooltipContent>
    </Tooltip>
  );
}
