"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ShieldCheck, Lock, Globe, FileText, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/Card"
import { Button } from "./ui/Button"
import { Badge } from "./ui/Badge"
import { cn } from "@/lib/utils"

interface LicensingCardProps {
  assetTitle: string
}

export function LicensingCard({ assetTitle }: LicensingCardProps) {
  const [licensed, setLicensed] = React.useState(false);
  const [activeLicense, setActiveLicense] = React.useState<string | null>(null);

  const licenses = [
    { id: "exclusive", title: "Exclusive License", price: "2.5 ETH", desc: "Full commercial rights, single entities." },
    { id: "broadcast", title: "Broadcast Tier", price: "1.0 ETH", desc: "TV and major network distribution." },
    { id: "digital", title: "Digital/Social", price: "0.2 ETH", desc: "Non-exclusive social media usage." }
  ];

  return (
    <Card className="bg-primary-700/30 border-primary-600/50 overflow-hidden">
      <CardHeader className="bg-primary-800/40 border-b border-primary-600/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center">
              <Lock className="h-5 w-5 text-accent-purple" />
            </div>
            <div>
              <CardTitle className="text-lg font-display italic tracking-wider">SMART CONTRACT LICENSING</CardTitle>
              <CardDescription className="text-xs">Manage decentralized commercial rights for {assetTitle}</CardDescription>
            </div>
          </div>
          <Badge variant={licensed ? "success" : "warning"} className="uppercase tracking-widest font-mono text-[10px]">
            {licensed ? "License Active" : "Unlicensed"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="grid gap-4">
          {licenses.map((license) => (
            <div 
              key={license.id}
              onClick={() => setActiveLicense(license.id)}
              className={cn(
                "p-4 rounded-xl border transition-all cursor-pointer group flex items-center justify-between",
                activeLicense === license.id 
                  ? "bg-accent-purple/5 border-accent-purple shadow-[0_0_15px_rgba(139,92,246,0.1)]" 
                  : "bg-primary-800/50 border-primary-600 hover:border-primary-500"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "h-8 w-8 rounded-full flex items-center justify-center border transition-colors",
                  activeLicense === license.id ? "bg-accent-purple border-accent-purple text-white" : "border-primary-600 text-primary-500"
                )}>
                  {activeLicense === license.id ? <CheckCircle2 className="h-4 w-4" /> : <div className="h-2 w-2 rounded-full bg-current" />}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white uppercase tracking-tight">{license.title}</h4>
                  <p className="text-[10px] text-primary-400">{license.desc}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-accent-purple font-mono">{license.price}</p>
                <p className="text-[9px] text-primary-500 uppercase font-bold tracking-tighter">Per Year</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-lg bg-black/20 border border-primary-600/50 space-y-3">
          <div className="flex items-center gap-2 text-accent-purple">
            <ShieldCheck className="h-4 w-4" />
            <span className="text-[10px] uppercase font-bold tracking-widest leading-none">Blockchain Verification</span>
          </div>
          <p className="text-xs text-primary-400 leading-relaxed font-mono">
            {activeLicense 
              ? `Ready to deploy smart contract for ${activeLicense.toUpperCase()} tier. Terms will be immutable on Polygon POS.` 
              : "Select a licensing tier to generate the smart contract parameters."}
          </p>
        </div>

        <Button 
          disabled={!activeLicense || licensed}
          onClick={() => {
            setLicensed(true);
          }}
          className={cn(
            "w-full h-12 uppercase tracking-[0.2em] font-bold text-xs",
            licensed ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "gradient-primary glow-emerald"
          )}
        >
          {licensed ? "Contract Deployed (Tx: 0x4f...9a1)" : "Execute Smart Contract"}
        </Button>
      </CardContent>
    </Card>
  )
}
