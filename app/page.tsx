"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { 
  Shield, 
  Fingerprint, 
  Radar, 
  Gavel, 
  MapPin, 
  Globe, 
  Lock, 
  Cpu, 
  TrendingUp, 
  CheckCircle,
  Bell,
  ArrowRight,
  Play,
  History,
  ShieldCheck,
  Award,
  Zap,
  ChevronDown
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { WorldMap } from "@/components/ui/WorldMap"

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

import { ThemeToggle } from "@/components/ThemeToggle"

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-accent-primary/30 font-body overflow-x-hidden">
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 px-8 py-5",
        isScrolled ? "bg-background/80 backdrop-blur-xl border-b border-primary-500/30" : "bg-transparent"
      )}>
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
             <div className="h-10 w-10 flex items-center justify-center rounded-lg gradient-primary shadow-glow group-hover:scale-110 transition-transform">
                <Shield className="h-6 w-6 text-white" />
             </div>
             <span className="text-2xl font-black font-display text-foreground tracking-tighter italic uppercase">
               DAP<span className="text-accent-primary">.Pro</span>
             </span>
          </Link>

          <div className="hidden md:flex gap-10 items-center">
            <Link className="text-sm font-medium text-primary-400 hover:text-accent-primary transition-colors" href="#features">Technology</Link>
            <Link className="text-sm font-medium text-primary-400 hover:text-accent-primary transition-colors" href="#intelligence">Intelligence</Link>
            <Link className="text-sm font-medium text-primary-400 hover:text-accent-primary transition-colors" href="#pricing">Pricing</Link>
          </div>

          <div className="flex items-center gap-6">
            <ThemeToggle />
            <Link href="/dashboard" className="hidden sm:block text-sm font-bold text-primary-400 hover:text-accent-primary transition-colors">Sign In</Link>
            <Button className="gradient-primary text-white font-extrabold px-6 py-2.5 rounded-md shadow-lg shadow-accent-primary/20" asChild>
               <Link href="/dashboard">Request Access</Link>
            </Button>
          </div>
        </div>
      </nav>


      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
          {/* Lexic Radial Glows */}
          <div className="absolute top-[10%] right-[-10%] w-[800px] h-[800px] bg-accent-primary/10 rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute bottom-[10%] left-[-10%] w-[800px] h-[800px] bg-accent-secondary/5 rounded-full blur-[150px] pointer-events-none" />
          
          <div className="max-w-5xl z-10 text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="success" className="px-6 py-1.5 uppercase tracking-[0.2em] italic text-[10px] border-accent-primary/20 bg-accent-primary/5">
                The Lexic Initiative
              </Badge>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl font-black font-display tracking-tight leading-[0.95] text-primary-50 italic uppercase"
            >
              Bulletproof <br />
              <span className="text-accent-primary">Media Sovereignty</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-primary-300 max-w-2xl mx-auto leading-relaxed font-body"
            >
              AI-powered media fingerprinting and real-time detection to stop leaks before they spread across the digital arena. Secure your legacy with the Diamond-Standard of Sports IP.
            </motion.p>

            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.4 }}
               className="flex flex-col sm:flex-row gap-5 justify-center"
            >
              <Button size="xl" className="gradient-primary text-white font-black text-lg px-12 py-5 rounded-xl shadow-2xl shadow-accent-primary/30 group">
                Request Access
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="secondary" size="xl" className="bg-primary-700/50 backdrop-blur-md text-white font-bold text-lg px-10 py-5 rounded-xl border border-primary-500/30 hover:bg-primary-600/50 transition-colors">
                Watch System Demo
              </Button>
            </motion.div>
          </div>

          {/* Dashboard Preview Module */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="mt-24 relative w-full max-w-6xl mx-auto perspective-distant"
          >
            <div className="absolute inset-0 bg-accent-primary/5 blur-[120px] rounded-full -z-10" />
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-primary/20 via-accent-secondary/20 to-accent-primary/20 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
              <div className="relative bg-primary-900/40 backdrop-blur-2xl rounded-3xl p-3 border border-primary-500/20 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                 <div className="rounded-2xl overflow-hidden border border-primary-600/30 bg-primary-900 group-hover:scale-[1.01] transition-transform duration-700">
                    <div className="h-8 bg-primary-800/80 border-b border-primary-600/30 flex items-center px-4 gap-2">
                       <div className="flex gap-1.5">
                          <div className="h-2 w-2 rounded-full bg-accent-danger/30" />
                          <div className="h-2 w-2 rounded-full bg-accent-tertiary/30" />
                          <div className="h-2 w-2 rounded-full bg-accent-primary/30" />
                       </div>
                       <div className="h-px flex-1 bg-primary-600/20" />
                       <div className="px-3 py-0.5 rounded-full bg-primary-700/50 border border-primary-600/50 text-[8px] font-mono text-primary-400 uppercase tracking-widest">Global Scan Active</div>
                    </div>
                    <div className="relative aspect-[16/9]">
                       <Image 
                         src="/images/hero_dashboard.png" 
                         alt="System Command Center" 
                         fill 
                         className="object-cover opacity-90"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-transparent" />
                       
                       {/* Animated Scan Line */}
                       <motion.div 
                         animate={{ top: ["0%", "100%", "0%"] }}
                         transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                         className="absolute inset-x-0 h-px bg-accent-primary shadow-[0_0_15px_var(--color-accent-primary)] z-10 opacity-50" 
                       />
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Feature Bento Grid */}
        <section id="features" className="py-40 px-6 max-w-7xl mx-auto">
          <div className="mb-20 space-y-4">
            <h2 className="text-4xl md:text-6xl font-black font-display italic uppercase text-primary-50 tracking-tight">Core Technology</h2>
            <div className="w-24 h-2 gradient-primary rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {/* Large Technical Module */}
             <motion.div 
               variants={itemVariants}
               whileHover={{ y: -8 }}
               className="md:col-span-2 bg-primary-700/30 rounded-[2.5rem] p-10 md:p-14 flex flex-col justify-between min-h-[500px] border border-primary-600/30 relative overflow-hidden group shadow-2xl"
             >
                <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                   <Fingerprint className="h-64 w-64 text-accent-primary" />
                </div>
                <div className="relative space-y-8">
                   <div className="w-16 h-16 bg-accent-primary/10 flex items-center justify-center rounded-2xl border border-accent-primary/20">
                      <Fingerprint className="h-8 w-8 text-accent-primary" />
                   </div>
                   <div className="space-y-4">
                      <h3 className="text-3xl md:text-5xl font-black font-display italic uppercase text-primary-50 leading-tight">AI Media <br /> Fingerprinting</h3>
                      <p className="text-primary-300 text-lg leading-relaxed max-w-md font-body">
                         Generate unique neural hashes that survive aggressive crops, aspect ratio changes, and heavy re-compression filters. Our CNN features detect content with 99.9% accuracy.
                      </p>
                   </div>
                </div>
                <div className="relative mt-12 flex flex-wrap gap-3">
                   <Badge variant="premium" className="px-6 py-2 bg-accent-primary/10 text-accent-primary border-accent-primary/20 uppercase tracking-widest text-[10px] font-bold">Neural Embedded</Badge>
                   <Badge variant="outline" className="px-6 py-2 border-primary-600 text-primary-400 uppercase tracking-widest text-[10px] font-bold">Proprietary V3</Badge>
                </div>
             </motion.div>

             {/* Web Scraper Module */}
             <motion.div 
               variants={itemVariants}
               whileHover={{ y: -8 }}
               className="bg-primary-900/60 rounded-[2.5rem] p-10 flex flex-col justify-between border border-primary-600/30 hover:border-accent-secondary/50 transition-all duration-500 shadow-xl"
             >
                <div className="space-y-8">
                   <div className="w-14 h-14 bg-accent-secondary/10 flex items-center justify-center rounded-2xl border border-accent-secondary/20">
                      <Radar className="h-7 w-7 text-accent-secondary" />
                   </div>
                   <div>
                      <h3 className="text-2xl font-black font-display italic uppercase text-primary-50 mb-4">Autonomous <br /> Web Scrapers</h3>
                      <p className="text-primary-400 text-sm leading-relaxed font-body">
                         Instant scanning across YouTube, Instagram, X (Twitter), TikTok, and private high-velocity telegram channels.
                      </p>
                   </div>
                </div>
                <Button variant="ghost" className="w-fit p-0 text-accent-secondary hover:text-white group">
                   Platform Scope
                   <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
             </motion.div>

             {/* Blockchain Module */}
             <motion.div 
               variants={itemVariants}
               whileHover={{ y: -8 }}
               className="bg-primary-900/60 rounded-[2.5rem] p-10 flex flex-col justify-between border border-primary-600/30 hover:border-accent-purple/50 transition-all duration-500 shadow-xl"
             >
                <div className="space-y-8">
                   <div className="w-14 h-14 bg-accent-purple/10 flex items-center justify-center rounded-2xl border border-accent-purple/20">
                      <Lock className="h-7 w-7 text-accent-purple" />
                   </div>
                   <div>
                      <h3 className="text-2xl font-black font-display italic uppercase text-white mb-4">Blockchain <br /> Sovereignty</h3>
                      <p className="text-primary-400 text-sm leading-relaxed font-body">
                         Immutable proof of ownership recorded on-chain with automated smart licensing and enforcement protocols.
                      </p>
                   </div>
                </div>
                <div className="text-[10px] font-mono text-primary-500 uppercase tracking-wider">SECURED ON POLYGON POS</div>
             </motion.div>

             {/* Wide Editorial Section */}
             <motion.div 
               variants={itemVariants}
               className="md:col-span-2 relative group overflow-hidden rounded-[2.5rem] min-h-[400px] border border-primary-600/30 shadow-2xl"
             >
                <div className="absolute inset-0 z-0">
                   <Image 
                     src="https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=2000" 
                     alt="Sports Stadium" 
                     fill 
                     className="object-cover opacity-40 group-hover:scale-110 transition-transform duration-1000"
                   />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-900/80 to-transparent z-10" />
                <div className="relative z-20 p-10 md:p-14 flex flex-col justify-end h-full max-w-lg">
                   <h3 className="text-3xl md:text-5xl font-black font-display italic uppercase text-white leading-[0.9] mb-4">Stadium-Scale <br /> Intelligence</h3>
                   <p className="text-primary-300 font-body">Scale with your demand. Whether it&apos;s the World Cup or a local derby, we protect every frame in milliseconds.</p>
                </div>
             </motion.div>
          </div>
        </section>

        {/* Command Center Visualization */}
        <section id="intelligence" className="py-40 bg-primary-900/40 relative overflow-hidden">
           <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                 <div className="space-y-10">
                    <div className="space-y-4">
                       <span className="text-accent-primary font-bold tracking-[0.3em] uppercase text-xs">Command Center v2.4</span>
                       <h2 className="text-5xl md:text-7xl font-black font-display italic uppercase text-primary-50 leading-tight">Global Threat <br /> Matrix</h2>
                       <p className="text-primary-300 text-lg leading-relaxed font-body max-w-xl">
                          Monitor unauthorized distributions via our real-time Virality Map. Identify hotspots of leaked content and trigger automated takedowns from a single HUD.
                       </p>
                    </div>

                    <div className="space-y-8">
                       <div className="flex gap-5">
                          <div className="shrink-0 w-12 h-12 rounded-xl bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center">
                             <TrendingUp className="h-6 w-6 text-accent-primary" />
                          </div>
                          <div className="space-y-1">
                             <h4 className="font-bold text-white uppercase italic tracking-wider">Virality Heatmaps</h4>
                             <p className="text-sm text-primary-400 font-body">Trace exactly where your content originated and how it&apos;s spreading across clusters.</p>
                          </div>
                       </div>
                       <div className="flex gap-5">
                          <div className="shrink-0 w-12 h-12 rounded-xl bg-accent-secondary/10 border border-accent-secondary/20 flex items-center justify-center">
                             <Bell className="h-6 w-6 text-accent-secondary" />
                          </div>
                          <div className="space-y-1">
                             <h4 className="font-bold text-white uppercase italic tracking-wider">Autonomous Flags</h4>
                             <p className="text-sm text-primary-400 font-body">Instant alerts triggered when neural signatures appear on non-whitelisted domains.</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="relative group">
                    <div className="absolute -inset-20 bg-accent-secondary/10 blur-[120px] rounded-full -z-10" />
                    <div className="bg-primary-800/80 backdrop-blur-xl rounded-[2rem] border border-primary-600/50 p-3 shadow-[0_0_80px_rgba(0,0,0,0.6)] rotate-2 group-hover:rotate-0 transition-transform duration-700">
                       <div className="rounded-2xl overflow-hidden border border-primary-600/30 relative aspect-video">
                          <WorldMap />
                          <div className="absolute bottom-6 left-6 p-4 rounded-xl bg-primary-900/90 backdrop-blur-md border border-primary-600/50 space-y-3 shadow-xl">
                             <div className="flex items-center gap-2 mb-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-accent-danger animate-pulse" />
                                <span className="text-[10px] font-bold text-white uppercase tracking-widest font-mono">Real-Time Threat Grid</span>
                             </div>
                             <div className="flex flex-col gap-2">
                                <div className="text-[9px] text-primary-400 uppercase font-mono">Hot Leak: EU-WEST (98.2%)</div>
                                <div className="text-[9px] text-primary-400 uppercase font-mono">Origin Point: STADIUM-A1</div>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Enforcement & Watermarking */}
        <section className="py-40 px-6 max-w-7xl mx-auto space-y-32">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-primary-700/30 p-12 rounded-[3.5rem] flex flex-col gap-8 border border-primary-600/30 group hover:bg-primary-700/50 transition-all duration-500"
              >
                 <div className="w-16 h-16 bg-accent-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Gavel className="h-8 w-8 text-accent-primary" />
                 </div>
                 <h3 className="text-4xl font-black font-display italic uppercase text-white">Automated <br /> Takedown API</h3>
                 <p className="text-primary-300 text-lg leading-relaxed font-body">
                    Legal notices sent in seconds. Our API connects directly to major platform copyright portals, turning a 4-hour manual process into a single click command.
                 </p>
                 <Button variant="ghost" className="w-fit p-0 text-accent-primary font-black uppercase tracking-widest text-xs group">
                    Explore Legal API 
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                 </Button>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-primary-700/30 p-12 rounded-[3.5rem] flex flex-col gap-8 border border-primary-600/30 group hover:bg-primary-700/50 transition-all duration-500"
              >
                 <div className="w-16 h-16 bg-accent-secondary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Zap className="h-8 w-8 text-accent-secondary" />
                 </div>
                 <h3 className="text-4xl font-black font-display italic uppercase text-white">Invisible <br /> Watermarking</h3>
                 <p className="text-primary-300 text-lg leading-relaxed font-body">
                    Embed imperceptible data directly into the video stream. Survives screengrabs, re-encoding, and even aggressive pixel warping by piracy networks.
                 </p>
                 <Button variant="ghost" className="w-fit p-0 text-accent-secondary font-black uppercase tracking-widest text-xs group">
                    Technical Specs
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                 </Button>
              </motion.div>
           </div>
           
           {/* FAQ Section */}
           <div className="max-w-3xl mx-auto space-y-16">
              <h2 className="text-4xl font-black font-display italic uppercase text-center text-primary-50 tracking-widest underline decoration-accent-primary decoration-4 underline-offset-8">Vigilance Center FAQ</h2>
              <div className="space-y-4">
                 {[
                   { q: "How fast is the detection?", a: "Our AI engines scan millions of hours of content across social platforms in near real-time,Typically flagging unauthorized uploads within seconds of appearing." },
                   { q: "Does it detect cropped footage?", a: "Yes. Our neural fingerprinting is specifically trained to recognize content even when it has been cropped to 1:1, mirrored, color-graded, or significantly compressed." },
                   { q: "Which platforms are supported?", a: "We support all major sports distribution platforms including YouTube, Instagram, X (Twitter), TikTok, Facebook, and various broadcast piracy networks." }
                 ].map((faq, i) => (
                    <div key={i} className="bg-primary-900/40 rounded-3xl p-8 border border-primary-600/30 hover:border-accent-primary/20 transition-all cursor-default group">
                       <h4 className="font-bold text-lg text-white mb-3 flex justify-between items-center italic uppercase tracking-wider group-hover:text-accent-primary transition-colors">
                          {faq.q}
                          <ChevronDown className="h-5 w-5 text-primary-600" />
                       </h4>
                       <p className="text-primary-400 text-sm leading-relaxed font-mono">{faq.a}</p>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        {/* Final CTA */}
        <section className="py-60 px-6 relative overflow-hidden">
           {/* Final Glow */}
           <div className="absolute inset-0 bg-accent-primary/10 blur-[150px] rounded-full translate-y-1/2 opacity-30" />
           <div className="max-w-6xl mx-auto relative z-10 text-center">
              <div className="bg-primary-700/20 backdrop-blur-3xl rounded-[4rem] p-16 md:p-32 border border-primary-600/30 relative">
                 <div className="absolute top-0 right-10 opacity-5">
                    <Shield className="h-96 w-96 text-white" />
                 </div>
                 <div className="relative space-y-12">
                    <h2 className="text-5xl md:text-8xl font-black font-display italic uppercase leading-[0.9] text-white">
                       Secure Your Legacy. <br />
                       <span className="text-accent-primary">Protect Now.</span>
                    </h2>
                    <p className="text-xl text-primary-300 max-w-2xl mx-auto leading-relaxed font-body">
                       Join the world's leading sports media organizations in securing their most valuable digital properties with Lexic.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                       <Button size="xl" className="gradient-primary text-white font-black text-2xl px-16 py-7 rounded-2xl shadow-emerald-500/20 shadow-2xl hover:scale-105 transition-transform duration-300">
                          Get Started Today
                       </Button>
                    </div>
                    <div className="flex items-center justify-center gap-6 pt-10 text-[10px] font-bold text-primary-500 uppercase tracking-widest font-mono">
                       <div className="flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-accent-primary" /> 24/7 Monitoring active
                       </div>
                       <div className="flex items-center gap-2">
                          <CheckCircle className="h-3 w-3 text-accent-primary" /> ISO-27001 Verified
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>
      </main>

      {/* Simplified Footer */}
      <footer className="py-20 px-8 border-t border-primary-600/30 bg-primary-900/20">
         <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="space-y-4 text-center md:text-left">
               <div className="flex items-center justify-center md:justify-start gap-2">
                  <span className="text-xl font-black font-display text-white tracking-tighter italic uppercase">DAP<span className="text-accent-primary">.Pro</span></span>
               </div>
               <p className="text-[10px] text-primary-500 max-w-xs font-mono uppercase tracking-widest leading-loose">
                  Securing the future of sports media assets through elite AI intelligence. All Rights Reserved.
               </p>
            </div>
            
            <div className="flex gap-16">
               <div className="space-y-4">
                  <h5 className="text-[10px] font-bold text-accent-primary uppercase tracking-[0.3em]">System</h5>
                  <ul className="text-[10px] font-bold text-primary-400 space-y-2 uppercase tracking-widest">
                     <li><Link href="#" className="hover:text-white transition-colors">API Docs</Link></li>
                     <li><Link href="#" className="hover:text-white transition-colors">Registry</Link></li>
                  </ul>
               </div>
               <div className="space-y-4">
                  <h5 className="text-[10px] font-bold text-accent-primary uppercase tracking-[0.3em]">Organization</h5>
                  <ul className="text-[10px] font-bold text-primary-400 space-y-2 uppercase tracking-widest">
                     <li><Link href="#" className="hover:text-white transition-colors">Legal</Link></li>
                     <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
                  </ul>
               </div>
            </div>
            
            <div className="text-[10px] font-mono text-primary-600">
               © 2024 LEXIC INITIATIVE. <br />
               VERSION 2.4.0_REV5_RELEASE
            </div>
         </div>
      </footer>
    </div>
  );
}
