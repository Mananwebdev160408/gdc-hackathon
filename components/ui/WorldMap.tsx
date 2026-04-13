"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function WorldMap() {
  return (
    <div className="relative w-full aspect-[2/1] bg-primary-800/10 rounded-xl overflow-hidden group">
      <svg
        viewBox="0 0 1000 500"
        className="w-full h-full opacity-30 group-hover:opacity-50 transition-opacity duration-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
      >
        {/* Simplified World Map Paths */}
        <path
          d="M150,150 L200,120 L250,140 L280,180 L260,220 L220,240 L180,220 Z"
          className="fill-primary-700/50 stroke-primary-600"
        />
        <path
          d="M450,100 L500,80 L550,110 L580,160 L540,200 L490,210 L440,170 Z"
          className="fill-primary-700/50 stroke-primary-600"
        />
        <path
          d="M700,250 L750,230 L800,260 L820,310 L780,350 L730,340 L700,300 Z"
          className="fill-primary-700/50 stroke-primary-600"
        />
        
        {/* Hotspots */}
        <motion.circle
          cx="220" cy="180" r="4"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="fill-accent-primary"
        />
        <motion.circle
          cx="520" cy="140" r="4"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
          className="fill-accent-purple"
        />
        <motion.circle
          cx="760" cy="290" r="4"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, delay: 1, repeat: Infinity }}
          className="fill-accent-secondary"
        />

        {/* Connection Lines */}
        <motion.path
          d="M220,180 Q370,120 520,140"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.3 }}
          transition={{ duration: 3, repeat: Infinity }}
          className="stroke-accent-primary"
          strokeDasharray="5,5"
        />
      </svg>
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 px-8 w-full max-w-4xl">
           {[
             { region: "North America", detections: "42%", status: "High" },
             { region: "Europe", detections: "31%", status: "Active" },
             { region: "Asia Pacific", detections: "18%", status: "Growth" },
             { region: "Others", detections: "9%", status: "Low" }
           ].map((item, idx) => (
             <motion.div 
               key={item.region}
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: idx * 0.1 }}
               className="bg-black/40 backdrop-blur-md p-4 rounded-lg border border-primary-600/50"
             >
                <div className="text-[10px] text-primary-500 uppercase font-bold tracking-widest">{item.region}</div>
                <div className="text-xl font-bold text-white font-display italic mt-1">{item.detections}</div>
                <div className={cn(
                  "text-[8px] uppercase tracking-tighter mt-1 px-1.5 py-0.5 rounded w-fit font-bold",
                  item.status === "High" ? "bg-accent-danger/20 text-accent-danger" : "bg-accent-primary/20 text-accent-primary"
                )}>{item.status}</div>
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  )
}
