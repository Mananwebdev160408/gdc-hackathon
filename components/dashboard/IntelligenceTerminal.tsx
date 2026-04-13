"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Cpu, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const LOG_ENTRIES = [
  "Initializing Lexic Neural Engine v2.4.0...",
  "Loading proprietary fingerprinting matrices...",
  "Scanning Instagram global clusters [Shard-A1]...",
  "Scanning TikTok high-velocity streams...",
  "Neural match detected: Score 0.94 [YouTube/SportsHQ]",
  "Autonomous flag triggered: Non-whitelisted origin.",
  "Blockchain proof verification started...",
  "Sovereignty Certificate #8271 verified on Polygon.",
  "Invisible watermark detected in sub-pixel metadata.",
  "Aggressive crop detected - Neural hash stable.",
  "Executing automated takedown protocol via API...",
  "Legal notice dispatched to platform portal.",
  "Registry update complete: Asset status [PROTECTED]",
];

export function IntelligenceTerminal({ className }: { className?: string }) {
  const [logs, setLogs] = React.useState<string[]>([LOG_ENTRIES[0], LOG_ENTRIES[1]]);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setLogs((prev) => {
        const nextEntry = LOG_ENTRIES[Math.floor(Math.random() * LOG_ENTRIES.length)];
        const newLogs = [...prev, nextEntry];
        if (newLogs.length > 50) return newLogs.slice(1);
        return newLogs;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div 
      className={cn(
        "bg-[#0d0e11] rounded-2xl border border-accent-primary/10 overflow-hidden shadow-2xl flex flex-col h-[400px]",
        className
      )}
    >
      {/* Terminal Header */}
      <div className="bg-[#1e2023] px-4 py-2 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-accent-primary" />
          <span className="text-[10px] font-mono font-bold text-accent-primary uppercase tracking-widest">
            LIVE_INTELLIGENCE_STREAM
          </span>
        </div>
        <div className="flex gap-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-accent-danger/30" />
          <div className="h-1.5 w-1.5 rounded-full bg-accent-tertiary/30" />
          <div className="h-1.5 w-1.5 rounded-full bg-accent-primary/50 animate-pulse" />
        </div>
      </div>

      {/* Terminal Content */}
      <div 
        ref={scrollRef}
        className="flex-1 p-4 font-mono text-[11px] leading-relaxed overflow-y-auto scrollbar-none"
      >
        <div className="space-y-1.5">
          <AnimatePresence initial={false}>
            {logs.map((log, i) => (
              <motion.div
                key={`${log}-${i}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex gap-3"
              >
                <span className="text-white/20 select-none">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                <span className={cn(
                  "text-primary-300",
                  log.includes("match detected") && "text-accent-tertiary font-bold",
                  log.includes("verified") && "text-accent-primary",
                  log.includes("takedown") && "text-accent-secondary"
                )}>
                  {`> ${log}`}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
          <motion.div 
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="w-1.5 h-3 bg-accent-primary inline-block align-middle ml-1"
          />
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-[#121316] px-4 py-2 border-t border-white/5 flex justify-between items-center text-[9px] font-mono text-white/40">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <Cpu className="h-3 w-3" />
            <span>NEURAL_LOAD: 24%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3 w-3" />
            <span>TRUST_SCORE: 0.992</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-accent-primary/60">
          <Zap className="h-3 w-3" />
          <span>VIGILANCE_ACTIVE</span>
        </div>
      </div>
    </div>
  );
}
