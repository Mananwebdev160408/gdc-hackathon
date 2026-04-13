"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { 
  User, 
  Mail, 
  Shield, 
  Key, 
  Fingerprint, 
  Bell, 
  Globe, 
  CreditCard, 
  ExternalLink,
  Save,
  ShieldCheck,
  AlertCircle,
  Clock,
  Zap,
  Lock
} from "lucide-react"
import { cn } from "../../../lib/utils"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { Badge } from "@/components/ui/Badge"
import { Switch } from "@/components/ui/Switch"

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

export default function ProfilePage() {
  const [isSaving, setIsSaving] = React.useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1500);
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 max-w-6xl mx-auto"
    >
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div variants={itemVariants} className="flex items-center gap-6">
          <div className="relative group">
            <div className="h-24 w-24 rounded-2xl gradient-primary flex items-center justify-center border-2 border-white/10 shadow-[0_0_20px_rgba(16,185,129,0.2)] group-hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all duration-500 overflow-hidden">
                <User className="h-12 w-12 text-white" />
            </div>
            <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-lg bg-primary-800 border border-primary-600 flex items-center justify-center text-accent-primary shadow-lg cursor-pointer hover:bg-primary-700">
               <Fingerprint className="h-4 w-4" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3">
               <h1 className="text-3xl font-bold font-display text-white italic uppercase tracking-tight">ALEX RIVERA</h1>
               <Badge className="bg-emerald-500/10 text-accent-primary border-accent-primary/20 text-[10px] tracking-widest uppercase">Diamond Node</Badge>
            </div>
            <p className="text-primary-400 font-mono text-xs mt-1">ID: OPS-8294-XQ2L • Member since March 2024</p>
          </div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="flex gap-3">
          <Button variant="outline" className="border-primary-600 text-primary-300 hover:text-white">
            <Globe className="h-4 w-4 mr-2" />
            Public Entity
          </Button>
          <Button onClick={handleSave} className="gradient-primary glow-emerald border-none shadow-lg px-8">
            {isSaving ? "Syncing..." : "Save Changes"}
            {!isSaving && <Save className="h-4 w-4 ml-2" />}
          </Button>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Account Details */}
        <div className="lg:col-span-2 space-y-8">
          <motion.div variants={itemVariants}>
            <Card className="bg-primary-700/30 border-primary-600/50 backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-lg font-display italic uppercase">Identity Management</CardTitle>
                <CardDescription>Update your personal and organizational credentials.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <Label htmlFor="fullname" className="text-[10px] uppercase tracking-widest font-bold text-primary-400">Legal Name</Label>
                       <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-500" />
                          <Input id="fullname" defaultValue="Alex Rivera" className="pl-10 bg-primary-800/50 border-primary-600" />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <Label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold text-primary-400">Operational Email</Label>
                       <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-500" />
                          <Input id="email" defaultValue="alex@obsidianshield.io" className="pl-10 bg-primary-800/50 border-primary-600" />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <Label htmlFor="org" className="text-[10px] uppercase tracking-widest font-bold text-primary-400">Organization / Agency</Label>
                       <div className="relative">
                          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-500" />
                          <Input id="org" defaultValue="Rivera Media Rights" className="pl-10 bg-primary-800/50 border-primary-600" />
                       </div>
                    </div>
                    <div className="space-y-2">
                       <Label htmlFor="role" className="text-[10px] uppercase tracking-widest font-bold text-primary-400">Operational Role</Label>
                       <div className="relative">
                          <Zap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary-500" />
                          <Input id="role" defaultValue="Global Rights Director" className="pl-10 bg-primary-800/50 border-primary-600" />
                       </div>
                    </div>
                 </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Security Command Center */}
          <motion.div variants={itemVariants}>
            <Card className="bg-primary-700/30 border-primary-600/50 backdrop-blur-md">
              <CardHeader>
                <div className="flex items-center gap-2">
                   <Lock className="h-5 w-5 text-accent-primary" />
                   <CardTitle className="text-lg font-display italic uppercase">Protocol Settings</CardTitle>
                </div>
                <CardDescription>Configure your security and access control parameters.</CardDescription>
              </CardHeader>
              <CardContent>
                 <div className="space-y-4">
                    {[
                      { title: "Quantum-Resistant 2FA", desc: "Require hardware security key for all asset registrations.", icon: ShieldCheck, checked: true },
                      { title: "Session Hardening", desc: "Auto-terminate inactive sessions after 15 minutes.", icon: Clock, checked: false },
                      { title: "Alert Webhooks", desc: "Relay matches directly to your security API endpoint.", icon: ExternalLink, checked: true }
                    ].map((pref) => (
                      <div key={pref.title} className="flex items-center justify-between p-4 rounded-xl bg-primary-800/40 border border-primary-600 hover:border-primary-500 transition-all">
                        <div className="flex gap-4 items-center">
                           <div className="h-10 w-10 rounded-lg bg-primary-900 border border-primary-700 flex items-center justify-center text-primary-400">
                             <pref.icon className="h-5 w-5" />
                           </div>
                           <div>
                              <h4 className="font-bold text-sm text-white uppercase italic tracking-wider">{pref.title}</h4>
                              <p className="text-[10px] text-primary-500">{pref.desc}</p>
                           </div>
                        </div>
                        <Switch defaultChecked={pref.checked} />
                      </div>
                    ))}
                 </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column: Protection Stats & Tier */}
        <div className="space-y-8">
          {/* Subscription Card */}
          <motion.div variants={itemVariants}>
            <Card className="bg-emerald-500/5 border-emerald-500/20 overflow-hidden relative group">
              <div className="absolute -top-12 -right-12 h-32 w-32 bg-accent-primary/10 rounded-full blur-3xl" />
              <CardHeader>
                 <span className="text-[10px] font-bold text-accent-primary uppercase tracking-widest font-mono">Current Ecosystem Level</span>
                 <CardTitle className="text-3xl font-bold text-white italic font-display mt-2 uppercase">DIAMOND NODE</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                       <span className="text-primary-400">Asset Slots</span>
                       <span className="text-white">842 / 5000</span>
                    </div>
                    <div className="h-1.5 w-full bg-primary-800 rounded-full overflow-hidden">
                       <div className="h-full bg-accent-primary w-[16.8%]" />
                    </div>
                 </div>
                 
                 <div className="space-y-3">
                    <p className="text-[10px] text-primary-500 uppercase tracking-widest font-bold">Node Entitlements</p>
                    <div className="grid gap-2">
                       {["Global Node Priority", "L1 Verification Speed", "Priority Legal Dispatch"].map(perk => (
                         <div key={perk} className="flex items-center gap-2 text-xs">
                           <Shield className="h-3 w-3 text-accent-primary" />
                           <span className="text-primary-300">{perk}</span>
                         </div>
                       ))}
                    </div>
                 </div>
                 
                 <Button className="w-full bg-white/5 border border-white/10 text-white hover:bg-white/10 uppercase font-bold tracking-widest text-[10px]">
                    Manage Nodes
                 </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Security Score */}
          <motion.div variants={itemVariants}>
            <Card className="bg-primary-700/30 border-primary-600/50">
               <CardHeader className="text-center">
                  <span className="text-[10px] font-bold text-primary-500 uppercase tracking-widest">Protocol Integrity Score</span>
                  <div className="relative h-32 w-32 mx-auto mt-4">
                     <svg className="h-full w-full" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-primary-800" />
                        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="210 283" strokeLinecap="round" className="text-accent-primary transform -rotate-90 origin-center filter drop-shadow-[0_0_8px_var(--color-accent-primary)]" />
                     </svg>
                     <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold text-white font-display italic leading-none">94</span>
                        <span className="text-[8px] text-primary-500 uppercase font-bold mt-1">SLA Health</span>
                     </div>
                  </div>
               </CardHeader>
               <CardContent className="pt-0">
                  <div className="p-3 rounded-lg bg-accent-tertiary/10 border border-accent-tertiary/20 flex gap-3">
                     <AlertCircle className="h-4 w-4 text-accent-tertiary shrink-0" />
                     <p className="text-[10px] text-primary-200 leading-relaxed font-medium">Verify your organizational entity to reach 100% and enable automated legal dispatch.</p>
                  </div>
               </CardContent>
            </Card>
          </motion.div>
          
          <motion.div variants={itemVariants}>
             <Button variant="ghost" className="w-full text-accent-danger hover:bg-accent-danger/10 shadow-none border border-transparent hover:border-accent-danger/20 font-bold uppercase tracking-widest text-[10px]">
                Deactivate Operational Context
             </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
