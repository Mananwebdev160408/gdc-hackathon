"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { 
  Shield, 
  Radar, 
  Activity, 
  Globe, 
  Lock, 
  ShieldAlert, 
  ChevronLeft,
  ChevronRight,
  Share2,
  Download,
  ExternalLink,
  Cpu,
  Fingerprint,
  TrendingUp,
  FileCheck
} from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useAppContext } from "../../../../context/AppContext"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { WorldMap } from "@/components/ui/WorldMap"
import { LicensingCard } from "@/components/LicensingCard"
import { Progress } from "@/components/ui/Progress"
import { cn } from "../../../../lib/utils"

export default function AssetDetailPage() {
  const { id } = useParams();
  const { assets } = useAppContext();
  const asset = assets.find(a => a.id.toString() === id) || assets[0];

  if (!asset) return <div>Asset not found</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-primary-600/30 pb-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild className="hover:bg-primary-800">
            <Link href="/dashboard/assets">
              <ChevronLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold font-display text-white italic uppercase">{asset.title}</h1>
              <Badge variant={asset.status === "Critical" ? "danger" : "success"} className="h-5 uppercase tracking-widest font-mono text-[9px]">
                {asset.status}
              </Badge>
            </div>
            <p className="text-primary-400 mt-1 flex items-center gap-2 font-mono text-xs">
              <span className="text-accent-primary">UID:</span> ASSET-{id}-F92K
              <span className="text-primary-600">|</span>
              <span className="text-accent-purple">PLATFORM:</span> {asset.platform.toUpperCase()}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Share Intelligence
          </Button>
          <Button size="sm" className="gradient-primary">
            <Download className="h-4 w-4 mr-2" />
            Enforcement Pack
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Intelligence HUD */}
        <div className="lg:col-span-2 space-y-8">
          {/* Fingerprint & Evidence HUD */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-primary-700/30 border-primary-600/50 overflow-hidden h-full">
              <CardHeader className="border-b border-primary-600/50 bg-primary-800/20 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Fingerprint className="h-4 w-4 text-accent-primary" />
                    <CardTitle className="text-xs font-display italic tracking-wider uppercase text-white">Neural Signature</CardTitle>
                  </div>
                  <Badge variant="outline" className="text-[8px] font-mono border-accent-primary/30 text-accent-primary">VERIFIED</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-8 gap-1 mb-4">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0.3 }}
                      animate={{ opacity: [0.3, 0.8, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
                      className={cn(
                        "aspect-square rounded-[1px]",
                        Math.random() > 0.7 ? "bg-accent-primary shadow-[0_0_4px_var(--color-accent-primary)]" : "bg-primary-800"
                      )}
                    />
                  ))}
                </div>
                <div className="space-y-4">
                  {[
                    { label: "Neural Match Confidence", val: 99.8 },
                    { label: "Crop Resistance Level", val: 84.2 },
                  ].map((feature) => (
                    <div key={feature.label} className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono">
                        <span className="text-primary-400">{feature.label}</span>
                        <span className="text-accent-primary">{feature.val}%</span>
                      </div>
                      <Progress value={feature.val} className="h-1" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary-700/30 border-primary-600/50 overflow-hidden h-full border-r-accent-primary/30 border-r-2">
              <CardHeader className="border-b border-primary-600/50 bg-primary-800/20 py-4">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-accent-danger" />
                  <CardTitle className="text-xs font-display italic tracking-wider uppercase text-white">Live Evidence Match</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-4 flex flex-col items-center justify-center min-h-[160px] relative group">
                <div className="flex gap-4 w-full h-full relative z-10">
                   <div className="flex-1 aspect-square bg-primary-900/80 rounded border border-primary-600/50 flex flex-col items-center justify-center p-2 text-center">
                      <div className="h-full w-full bg-primary-700 flex items-center justify-center text-[8px] text-primary-500 font-bold border border-white/5 mb-1">ORIGINAL</div>
                      <span className="text-[7px] font-mono text-primary-400">HASH: 8f9a...</span>
                   </div>
                   <div className="flex flex-col items-center justify-center">
                      <div className="h-px w-6 bg-accent-danger animate-pulse shadow-[0_0_8px_var(--color-accent-danger)]" />
                      <span className="text-[8px] font-black text-accent-danger mt-1">98%</span>
                   </div>
                   <div className="flex-1 aspect-square bg-accent-danger/5 rounded border border-accent-danger/30 flex flex-col items-center justify-center p-2 text-center ring-1 ring-accent-danger/20">
                      <div className="h-full w-full bg-accent-danger/10 flex items-center justify-center text-[8px] text-accent-danger font-bold border border-accent-danger/20 mb-1">DETECTED</div>
                      <span className="text-[7px] font-mono text-accent-danger">MATCH_ID: 4x2</span>
                   </div>
                </div>
                {/* Scanning line overlay */}
                <motion.div 
                   animate={{ left: ["0%", "100%", "0%"] }}
                   transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                   className="absolute inset-y-0 w-px bg-accent-danger/40 z-20 pointer-events-none" 
                />
              </CardContent>
            </Card>
          </div>

          {/* Virality & Spread Map */}
          <Card className="bg-primary-700/30 border-primary-600/50 overflow-hidden">
             <CardHeader className="border-b border-primary-600/50 pb-4">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <TrendingUp className="h-5 w-5 text-accent-secondary" />
                      <CardTitle className="text-lg font-display italic tracking-wider uppercase">Virality & Heat Projection</CardTitle>
                   </div>
                   <div className="flex gap-2">
                      <Badge variant="info" className="font-mono text-[9px]">142.5K REACH</Badge>
                   </div>
                </div>
             </CardHeader>
             <CardContent className="p-0 h-[400px] relative">
                <div className="absolute inset-0 z-0 bg-primary-900/40">
                  <WorldMap />
                </div>
                {/* Legend/Overlay */}
                <div className="absolute bottom-6 left-6 z-10 p-4 rounded-xl bg-primary-900/80 backdrop-blur-md border border-primary-600/50 space-y-3">
                   <p className="text-[10px] font-bold text-white uppercase tracking-widest border-b border-primary-600/50 pb-2 mb-2">Spread Velocity</p>
                   <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-accent-danger animate-pulse shadow-[0_0_8px_var(--color-accent-danger)]" />
                        <span className="text-[10px] text-primary-300">Hot Leak: EU-WEST (98.2%)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-accent-primary" />
                        <span className="text-[10px] text-primary-300">Verified Origin: US-EAST</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-accent-secondary" />
                        <span className="text-[10px] text-primary-300">Scanning Node: ASIA-PACIFIC</span>
                      </div>
                   </div>
                </div>
             </CardContent>
          </Card>
        </div>

        {/* Right Column: Registry & Takedown */}
        <div className="space-y-8">
          {/* Ownership Certificate */}
          <Card className="bg-primary-900 border-primary-600/50 overflow-hidden relative shadow-2xl">
            <div className="absolute top-0 right-0 p-3 opacity-10">
               <FileCheck className="h-24 w-24" />
            </div>
            <CardHeader className="pb-2">
               <CardTitle className="text-sm font-bold uppercase tracking-widest text-primary-400">Registry Certificate</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="text-center py-6 border-y border-primary-800 space-y-2">
                  <p className="text-[10px] text-primary-500 uppercase font-bold tracking-widest">Ownership Token</p>
                  <p className="text-xl font-display italic text-white tracking-widest">#DAP-PRO-99420</p>
                  <Badge variant="success" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 font-mono text-[10px]">VERIFIED CLAIM</Badge>
               </div>
               
               <div className="space-y-4">
                  <div className="flex justify-between items-center text-[11px]">
                     <span className="text-primary-500 uppercase font-bold">Network</span>
                     <span className="text-white font-mono uppercase">Polygon POS</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                     <span className="text-primary-500 uppercase font-bold">Timestamp</span>
                     <span className="text-white font-mono">2024.03.14 09:12 UTC</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                     <span className="text-primary-500 uppercase font-bold">Contract</span>
                     <span className="text-primary-300 font-mono text-[10px]">0x7fb...a829 <ExternalLink className="h-3 w-3 inline ml-1 cursor-pointer" /></span>
                  </div>
               </div>
               
               <Button variant="secondary" className="w-full text-[10px] font-bold uppercase tracking-widest py-6 border-primary-700">
                  Renew Registration
               </Button>
            </CardContent>
          </Card>

          {/* Licensing Management */}
          <LicensingCard assetTitle={asset.title} />

          {/* Matches Quick View */}
          <Card className="bg-primary-700/30 border-primary-600/50">
            <CardHeader className="pb-2">
               <CardTitle className="text-sm font-bold uppercase tracking-widest">Active Infringements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
               {[1, 2].map((i) => (
                 <div key={i} className="flex gap-4 p-3 rounded-lg bg-primary-800 hover:border-accent-danger/30 border border-transparent transition-all cursor-pointer">
                    <div className="h-12 w-12 rounded bg-primary-900 flex items-center justify-center border border-white/5 opacity-50">
                       <ShieldAlert className="h-5 w-5 text-accent-danger" />
                    </div>
                    <div className="flex flex-col min-w-0 flex-1">
                       <p className="text-xs font-bold text-white truncate uppercase">YOUTUBE.COM/WATCH?V=XYZ...</p>
                       <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-mono text-accent-danger font-bold">98% Match</span>
                          <span className="text-[10px] text-primary-500">•</span>
                          <span className="text-[10px] text-primary-500">2h ago</span>
                       </div>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-primary-400">
                       <ChevronRight className="h-4 w-4" />
                    </Button>
                 </div>
               ))}
               <Button variant="ghost" className="w-full text-[10px] uppercase font-bold tracking-widest text-primary-400 hover:text-white" asChild>
                  <Link href="/dashboard/monitor">View All Detection Reports</Link>
               </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
