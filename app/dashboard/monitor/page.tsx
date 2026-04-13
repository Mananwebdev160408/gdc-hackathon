"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { 
  Radar, 
  Search, 
  ShieldAlert, 
  ExternalLink, 
  MoreVertical, 
  Play, 
  Pause, 
  RotateCcw,
  PlayCircle,
  Camera,
  Globe,
  FileText,
  Gavel
} from "lucide-react"
import { cn } from "../../../lib/utils"
import { useAppContext } from "../../../context/AppContext"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Progress } from "@/components/ui/Progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs"
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/DropdownMenu"

const scanners = [
  {
    platform: "YouTube",
    icon: PlayCircle,
    status: "Scanning",
    progress: 65,
    results: 142,
    matches: 4,
    color: "text-red-500"
  },
  {
    platform: "Instagram",
    icon: Camera,
    status: "Active",
    progress: 88,
    results: 310,
    matches: 1,
    color: "text-pink-500"
  },
  {
    platform: "X (Twitter)",
    icon: Globe,
    status: "Paused",
    progress: 0,
    results: 0,
    matches: 0,
    color: "text-primary-50"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function MonitorPage() {
  const { matches } = useAppContext();

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-bold font-display text-white italic uppercase">Real-Time Monitor</h1>
        <p className="text-primary-400 mt-1">Autonomous agents searching global platforms for your protected media.</p>
      </motion.div>

      {/* Active Scanners & Live Terminal */}
      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 grid md:grid-cols-3 gap-6">
          {scanners.map((scanner) => (
            <motion.div key={scanner.platform} variants={itemVariants}>
              <Card className="bg-primary-700/30 border-primary-600/50 hover:border-accent-primary/30 transition-all">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-primary-800 ring-1 ring-primary-500`}>
                        <scanner.icon className={`h-5 w-5 ${scanner.color}`} />
                      </div>
                      <div>
                        <CardTitle className="text-sm font-bold uppercase tracking-wider">{scanner.platform}</CardTitle>
                        <CardDescription className="text-xs">
                          {scanner.status === "Scanning" && <span className="text-accent-primary flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-accent-primary animate-pulse" /> Scanning...</span>}
                          {scanner.status === "Active" && <span className="text-accent-secondary">Idle / Monitoring</span>}
                          {scanner.status === "Paused" && <span className="text-primary-500">Service Paused</span>}
                        </CardDescription>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      {scanner.status === "Scanning" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest">
                      <span className="text-primary-400">Scan Progress</span>
                      <span className="text-primary-50">{scanner.progress}%</span>
                    </div>
                    <Progress value={scanner.progress} className="h-2" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-primary-500 uppercase font-bold">Files Indexed</p>
                      <p className="text-lg font-bold text-primary-50">{scanner.results}</p>
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-primary-500 uppercase font-bold">Matches Found</p>
                      <p className={`text-lg font-bold ${scanner.matches > 0 ? "text-accent-danger" : "text-primary-500"}`}>{scanner.matches}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Intelligence terminal */}
        <motion.div variants={itemVariants} className="lg:col-span-1">
           <Card className="bg-primary-900/80 border-primary-600/50 h-full flex flex-col font-mono overflow-hidden shadow-2xl relative">
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent-primary/50 to-transparent" />
              <CardHeader className="py-3 px-4 bg-primary-800/50 border-b border-primary-600/50">
                 <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-accent-primary animate-pulse" />
                    <CardTitle className="text-[10px] uppercase tracking-widest text-primary-300 font-bold">Intelligence Terminal</CardTitle>
                 </div>
              </CardHeader>
              <CardContent className="p-0 flex-1 flex flex-col min-h-[300px]">
                 <div className="flex-1 p-4 text-[10px] leading-relaxed overflow-y-auto max-h-[400px] scrollbar-hide">
                    <div className="space-y-3">
                       <div className="p-2 bg-primary-800/30 rounded border border-primary-600/30">
                          <span className="text-primary-500">[11:02:14]</span> <span className="text-accent-secondary uppercase">SYS_OK</span><br />
                          <span className="text-primary-300">Scanning YouTube global shards...</span>
                       </div>
                       {[
                         { t: "11:03:42", p: "IG", msg: "Visual fingerprint match detected", s: "CRITICAL" },
                         { t: "11:04:12", p: "TW", msg: "Scanning node AP-EAST-1 connected", s: "INFO" },
                         { t: "11:05:01", p: "YT", msg: "DMCA automation triggered: ID_882", s: "WARNING" },
                         { t: "11:05:22", p: "IG", msg: "Hash collision found in CDN cache", s: "CRITICAL" },
                       ].map((log, i) => (
                         <div key={i} className="space-y-1">
                            <div className="flex items-center gap-2">
                               <span className="text-primary-500">[{log.t}]</span>
                               <span className={cn(
                                 "px-1 py-0.5 rounded text-[8px] font-bold",
                                 log.s === 'CRITICAL' ? "bg-accent-danger/20 text-accent-danger" : 
                                 log.s === 'WARNING' ? "bg-accent-tertiary/20 text-accent-tertiary" : "bg-primary-700 text-primary-300"
                               )}>
                                 {log.s}
                               </span>
                            </div>
                            <p className="text-primary-100 pl-2 border-l border-primary-700 ml-1">{log.msg}</p>
                         </div>
                       ))}
                       <div className="pt-2">
                          <span className="text-accent-primary">root@lexic:~$</span>
                          <span className="ml-2 h-4 w-1.5 bg-accent-primary inline-block animate-pulse align-middle" />
                       </div>
                    </div>
                 </div>
                 <div className="p-3 border-t border-primary-600/50 bg-primary-800/30">
                    <div className="flex justify-between items-center text-[8px] uppercase tracking-tighter text-primary-500 font-bold">
                       <span>Nodes: 142 Active</span>
                       <span>Bps: 1.2 GB/s</span>
                    </div>
                 </div>
              </CardContent>
           </Card>
        </motion.div>
      </div>

      {/* Main Monitoring Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs defaultValue="matches" className="w-full">
          <TabsList className="bg-primary-800/50 border-primary-600 mb-6">
            <TabsTrigger value="matches" className="gap-2">
              <ShieldAlert className="h-4 w-4" />
              Detected Matches
            </TabsTrigger>
            <TabsTrigger value="platforms" className="gap-2">
              <Globe className="h-4 w-4" />
              Platform Status
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Scan History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="matches">
            <Card className="bg-primary-700/30 border-primary-600/50 overflow-hidden">
              <div className="overflow-x-auto min-h-[400px]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-primary-800/80 text-[10px] uppercase font-bold tracking-widest text-primary-400 border-b border-primary-600 font-mono">
                    <tr>
                      <th className="px-6 py-4">Original Asset</th>
                      <th className="px-6 py-4">Detected URL</th>
                      <th className="px-6 py-4 text-center">Similarity</th>
                      <th className="px-6 py-4">Platform</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Found At</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary-600">
                    {matches.map((match) => (
                      <tr key={match.id} className="hover:bg-primary-900/40 transition-colors group">
                        <td className="px-6 py-4 font-medium text-primary-50">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded bg-primary-800 flex items-center justify-center border border-white/5 shadow-inner">
                              <FileText className="h-4 w-4 text-primary-400" />
                            </div>
                            <span className="truncate max-w-[180px] text-xs uppercase tracking-tight font-bold">{match.assetTitle}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <a href="#" className="text-accent-secondary hover:underline flex items-center gap-1.5 font-mono text-[11px] opacity-80 hover:opacity-100 transition-opacity">
                            {match.detectedUrl}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <span className={cn(
                              "font-bold font-mono text-[10px] mb-1",
                              match.similarity > 95 ? "text-accent-danger" : 
                              match.similarity > 90 ? "text-accent-tertiary" : "text-accent-primary"
                            )}>
                              {match.similarity}%
                            </span>
                            <div className="w-16 h-1.5 bg-primary-800 rounded-full overflow-hidden shadow-inner">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${match.similarity}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className={cn(
                                  "h-full rounded-full transition-all duration-1000",
                                  match.similarity > 95 ? "bg-accent-danger shadow-[0_0_8px_var(--color-accent-danger)]" : 
                                  "bg-accent-primary shadow-[0_0_8px_var(--color-accent-primary)]"
                                )} 
                              />
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant="outline" className="border-primary-500 text-primary-300 text-[10px] font-mono">
                            {match.platform}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              match.status === "Flagged" ? "bg-accent-danger shadow-[0_0_4px_var(--color-accent-danger)]" : "bg-primary-400"
                            )} />
                            <span className="text-[10px] font-bold uppercase tracking-tighter text-primary-200">{match.status}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-[10px] text-primary-400 font-mono">
                          {match.time}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary-700">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48 bg-primary-800 border-primary-600 shadow-xl">
                              <DropdownMenuLabel className="font-display italic uppercase tracking-widest text-[10px]">Match Actions</DropdownMenuLabel>
                              <DropdownMenuItem className="gap-2 cursor-pointer focus:bg-primary-700 transition-colors">
                                <Search className="h-4 w-4" />
                                View Evidence
                              </DropdownMenuItem>
                              <DropdownMenuItem className="gap-2 text-accent-primary cursor-pointer focus:bg-accent-primary/10 transition-colors">
                                <Gavel className="h-4 w-4" />
                                Send Takedown
                              </DropdownMenuItem>
                              <DropdownMenuSeparator className="bg-primary-600" />
                              <DropdownMenuItem className="gap-2 text-accent-danger cursor-pointer focus:bg-accent-danger/10 transition-colors">
                                <ShieldAlert className="h-4 w-4" />
                                Dismiss Match
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="platforms">
            <div className="grid md:grid-cols-2 gap-8 py-24 text-center text-primary-400">
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <Globe className="h-16 w-16 mx-auto mb-6 opacity-20" />
                <h3 className="text-white font-bold uppercase tracking-widest italic mb-2">Global Coverage</h3>
                <p className="text-sm max-w-xs mx-auto">Platform status view under heavy load. Syncing with 4 global edge regions.</p>
                <Button variant="secondary" size="sm" className="mt-6 font-mono text-[10px]">Refresh Nodes</Button>
              </motion.div>
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
                <Radar className="h-16 w-16 mx-auto mb-6 opacity-20 animate-pulse text-accent-primary" />
                <h3 className="text-white font-bold uppercase tracking-widest italic mb-2">Edge Indexing</h3>
                <p className="text-sm max-w-xs mx-auto">Initializing real-time scanning nodes in EU-WEST-1 and AP-SOUTH-2.</p>
              </motion.div>
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}
