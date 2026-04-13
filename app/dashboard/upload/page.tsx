"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Upload as UploadIcon, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  FileText, 
  ShieldCheck, 
  Settings2,
  X,
  Plus,
  Radar
} from "lucide-react"
import { cn } from "../../../lib/utils"
import { useAppContext } from "../../../context/AppContext"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Textarea } from "@/components/ui/Textarea"
import { Label } from "@/components/ui/Label"
import { Switch } from "@/components/ui/Switch"
import { Progress } from "@/components/ui/Progress"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/Select"
import { Badge } from "@/components/ui/Badge"

const steps = [
  { id: 1, title: "Media Upload", icon: UploadIcon },
  { id: 2, title: "Asset Details", icon: FileText },
  { id: 3, title: "Protection", icon: ShieldCheck },
  { id: 4, title: "Review", icon: Check }
];

export default function UploadPage() {
  const { addAsset } = useAppContext();
  const [currentStep, setCurrentStep] = React.useState(1);
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const [isUploading, setIsUploading] = React.useState(false);
  
  // Form State
  const [title, setTitle] = React.useState("");

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const simulateUpload = () => {
    setIsUploading(true);
    let dev_progress = 0;
    const interval = setInterval(() => {
      dev_progress += 10;
      setUploadProgress(dev_progress);
      if (dev_progress >= 100) {
        clearInterval(interval);
        setIsUploading(false);
        handleNext();
      }
    }, 200);
  };

  const handleFinalize = () => {
    addAsset({
      title: title || "New Asset Registration",
      type: "Video",
      platform: "Global Nodes",
      status: "Active",
      matches: 0,
      date: new Date().toISOString().split('T')[0],
      thumbnail: "bg-accent-primary/20"
    });
    window.location.href = '/dashboard/assets';
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold font-display text-white italic uppercase tracking-tight">Register Asset</h1>
        <p className="text-primary-400 mt-1">Submit your media IP into the protection ecosystem.</p>
      </div>

      {/* Stepper */}
      <div className="flex justify-between items-center px-4">
        {steps.map((step, idx) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={() => step.id < currentStep && setCurrentStep(step.id)}>
              <motion.div 
                animate={{
                  scale: currentStep === step.id ? 1.1 : 1,
                  backgroundColor: currentStep === step.id ? "var(--color-accent-primary)" : 
                                  currentStep > step.id ? "rgba(var(--color-primary-700), 1)" : "rgba(var(--color-primary-900), 1)"
                }}
                className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                  currentStep === step.id ? "border-accent-primary text-white shadow-lg shadow-emerald-500/20" : 
                  currentStep > step.id ? "border-accent-primary text-accent-primary" : 
                  "border-primary-600 text-primary-500"
                )}
              >
                {currentStep > step.id ? <Check className="h-5 w-5" /> : <step.icon className="h-5 w-5" />}
              </motion.div>
              <span className={cn(
                "text-[10px] font-bold uppercase tracking-widest transition-colors",
                currentStep === step.id ? "text-accent-primary" : "text-primary-500"
              )}>
                {step.title}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div className={cn(
                "flex-1 h-px mx-4 mb-6 transition-colors duration-500",
                currentStep > step.id ? "bg-accent-primary" : "bg-primary-600"
              )} />
            )}
          </React.Fragment>
        ))}
      </div>

      <Card className="bg-primary-700/30 border-primary-600/50 overflow-hidden min-h-[520px] flex flex-col backdrop-blur-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1"
          >
            {/* Step 1: Media Upload */}
            {currentStep === 1 && (
              <div className="flex-1 flex flex-col items-center justify-center p-12 space-y-8 h-full">
                <div 
                  className={cn(
                    "w-full max-w-xl p-12 border-2 border-dashed rounded-2xl transition-all group cursor-pointer relative overflow-hidden flex flex-col items-center gap-4",
                    isUploading ? "border-accent-primary bg-accent-primary/5 ring-1 ring-accent-primary/20" : "border-primary-600 bg-primary-800/20 hover:border-accent-primary/50"
                  )}
                  onClick={() => !isUploading && simulateUpload()}
                >
                  {/* Scanning Animation */}
                  {isUploading && (
                    <motion.div 
                      key="scan-line"
                      initial={{ top: "-10%" }}
                      animate={{ top: "110%" }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-x-0 h-px bg-accent-primary/50 shadow-[0_0_15px_var(--color-accent-primary)] z-20 pointer-events-none"
                    />
                  )}
                  
                  {isUploading && (
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05)_0%,transparent_70%)] animate-pulse pointer-events-none" />
                  )}

                  <div className={cn(
                    "h-20 w-20 rounded-full bg-primary-800 border flex items-center justify-center transition-all duration-500 relative z-10",
                    isUploading ? "border-accent-primary shadow-[0_0_20px_rgba(16,185,129,0.2)]" : "border-primary-600 group-hover:scale-110 group-hover:border-accent-primary"
                  )}>
                    {isUploading ? (
                      <Radar className="h-10 w-10 text-accent-primary animate-spin" />
                    ) : (
                      <UploadIcon className="h-10 w-10 text-primary-400 group-hover:text-accent-primary" />
                    )}
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold text-primary-50 uppercase italic tracking-wider">
                      {isUploading ? "Processing Neural Fingerprint" : "Drag & Drop Media"}
                    </h3>
                    <p className="text-primary-400 text-xs mt-1 font-mono">
                      {isUploading ? "ENHANCING CONTRAST & KEYFRAME EXTRACTION" : "SUPPORTED: MP4, MOV, JPG, PNG (MAX 500MB)"}
                    </p>
                  </div>
                  {!isUploading && (
                    <Button variant="secondary" className="mt-4 px-8 py-6 rounded-xl font-bold uppercase tracking-widest text-[11px] border-primary-600 relative z-10">
                      Browse Files
                    </Button>
                  )}
                </div>

                {isUploading && (
                  <div className="w-full max-w-xl space-y-4">
                     <div className="flex justify-between items-end">
                        <div className="space-y-1">
                           <p className="text-[10px] font-mono font-bold text-accent-primary uppercase tracking-[0.2em] animate-pulse">
                              {uploadProgress < 30 ? "Initializing Edge Node..." : 
                               uploadProgress < 60 ? "Hashing Media Stream..." : 
                               uploadProgress < 90 ? "Injecting Watermark..." : "Finalizing Registry..."}
                           </p>
                           <p className="text-[9px] text-primary-500 font-mono">NODE_ID: OB-SYNC-92 // LATENCY: 12ms</p>
                        </div>
                        <span className="text-lg font-mono font-bold text-white tracking-tighter">{uploadProgress}%</span>
                     </div>
                     <Progress value={uploadProgress} className="h-2 rounded-full overflow-hidden bg-primary-800 border border-primary-700 shadow-inner" />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-8 w-full max-w-xl mt-8 pt-8 border-t border-primary-600/30">
                   <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary-800/50 flex items-center justify-center border border-primary-600 bg-gradient-to-br from-primary-800 to-primary-900 group-hover:border-accent-primary transition-colors">
                        <Check className="h-5 w-5 text-accent-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-white uppercase tracking-tighter">Secure</p>
                        <p className="text-[10px] text-primary-500">End-to-end encrypted</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary-800/50 flex items-center justify-center border border-primary-600 bg-gradient-to-br from-primary-800 to-primary-900 group-hover:border-accent-primary transition-colors">
                        <Check className="h-5 w-5 text-accent-primary" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-white uppercase tracking-tighter">Automated</p>
                        <p className="text-[10px] text-primary-500">AI fingerprinting active</p>
                      </div>
                   </div>
                </div>
              </div>
            )}

            {/* Step 2: Asset Details */}
            {currentStep === 2 && (
              <CardContent className="p-12 space-y-8">
                <div className="grid gap-8">
                   <div className="space-y-4">
                     <Label htmlFor="title" className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary-400">Asset Identity</Label>
                     <Input 
                      id="title" 
                      placeholder="e.g. Lakers vs Celtics - Q4 Highlights" 
                      className="bg-primary-800/50 border-primary-600 text-lg py-6"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                   </div>
                   <div className="space-y-4">
                     <Label htmlFor="desc" className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary-400">Contextual Metadata</Label>
                     <Textarea id="desc" placeholder="Provide extra context for content detection..." className="bg-primary-800/50 border-primary-600 min-h-[120px]" />
                   </div>
                   <div className="grid sm:grid-cols-2 gap-8">
                     <div className="space-y-4">
                       <Label className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary-400">Asset Category</Label>
                       <Select defaultValue="gameplay">
                         <SelectTrigger className="bg-primary-800/50 border-primary-600 py-6">
                           <SelectValue />
                         </SelectTrigger>
                         <SelectContent className="bg-primary-800 border-primary-600">
                           <SelectItem value="gameplay">Gameplay Highlights</SelectItem>
                           <SelectItem value="interview">Interviews</SelectItem>
                           <SelectItem value="behind">Behind the Scenes</SelectItem>
                           <SelectItem value="commercial">Commercial/Spots</SelectItem>
                         </SelectContent>
                       </Select>
                     </div>
                     <div className="space-y-4">
                       <Label className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary-400">Legal Source</Label>
                       <Select defaultValue="direct">
                         <SelectTrigger className="bg-primary-800/50 border-primary-600 py-6">
                           <SelectValue />
                         </SelectTrigger>
                         <SelectContent className="bg-primary-800 border-primary-600">
                           <SelectItem value="direct">Direct Upload</SelectItem>
                           <SelectItem value="youtube">YouTube Original</SelectItem>
                           <SelectItem value="broadcast">Live Broadcast Feed</SelectItem>
                         </SelectContent>
                       </Select>
                     </div>
                   </div>
                </div>
              </CardContent>
            )}

            {/* Step 3: Protection Settings */}
            {currentStep === 3 && (
              <CardContent className="p-12 px-16 space-y-12">
                 <div className="space-y-4">
                    <Label className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary-400">Enable Protection Layers</Label>
                    <div className="space-y-4">
                      {[
                        { title: "AI FINGERPRINTING", desc: "Temporal hash across entire media stream.", icon: Radar, color: "text-accent-primary", checked: true },
                        { title: "BLOCKCHAIN REGISTRY", desc: "Immutable timestamp on Polygon network.", icon: ShieldCheck, color: "text-accent-purple", checked: true },
                        { title: "STAIN WATERMARKING", desc: "Invisible bitstream marker embedding.", icon: Settings2, color: "text-accent-secondary", badge: "BETA" }
                      ].map((layer) => (
                        <div key={layer.title} className="flex items-center justify-between p-6 rounded-xl bg-primary-800/40 border border-primary-600 hover:border-accent-primary/20 transition-all">
                          <div className="flex gap-4">
                             <div className="h-10 w-10 rounded-lg bg-primary-900 border border-primary-700 flex items-center justify-center">
                               <layer.icon className={cn("h-5 w-5", layer.color)} />
                             </div>
                             <div>
                                <h4 className="font-bold text-sm text-white flex items-center gap-2 italic uppercase tracking-wider">
                                  {layer.title}
                                  {layer.badge && <Badge variant="default" className="text-[8px] tracking-widest">{layer.badge}</Badge>}
                                </h4>
                                <p className="text-xs text-primary-400 mt-0.5">{layer.desc}</p>
                             </div>
                          </div>
                          <Switch defaultChecked={layer.checked} />
                        </div>
                      ))}
                    </div>
                 </div>
                 
                 <div className="space-y-6 pt-4">
                    <Label className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary-400">Monitoring Aggression</Label>
                    <div className="grid grid-cols-3 gap-6">
                       {['Hourly', 'Daily', 'On Demand'].map(freq => (
                         <div key={freq} className={cn(
                           "p-4 rounded-xl border flex flex-col items-center gap-2 cursor-pointer transition-all border-dashed py-8",
                           freq === 'Daily' ? "bg-accent-primary/5 border-accent-primary text-accent-primary" : "bg-primary-800/30 border-primary-600 text-primary-400 hover:border-primary-500"
                         )}>
                           <span className="text-[10px] font-bold uppercase tracking-widest">{freq}</span>
                         </div>
                       ))}
                    </div>
                 </div>
              </CardContent>
            )}

            {/* Step 4: Final Review */}
            {currentStep === 4 && (
              <div className="flex-1 flex flex-col p-12 space-y-12">
                 <div className="flex flex-col items-center gap-6 text-center">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="h-24 w-24 rounded-full gradient-primary flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)] border-4 border-white/10"
                    >
                      <Check className="h-12 w-12 text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-3xl font-bold font-display text-white italic uppercase tracking-tight">System Ready</h3>
                      <p className="text-primary-400 max-w-sm mt-2 text-sm leading-relaxed mx-auto">Asset configuration complete. Initiating global node indexing upon final confirmation.</p>
                    </div>
                 </div>
                 
                 <Card className="bg-primary-900/50 border-primary-600/50 shadow-inner">
                    <CardContent className="p-8 grid grid-cols-2 gap-y-8 gap-x-12">
                       <div className="space-y-1.5">
                          <p className="text-[10px] text-primary-500 uppercase font-bold tracking-widest font-mono">Asset Title</p>
                          <p className="text-sm text-primary-50 font-bold uppercase truncate">{title || "Untitled Registration"}</p>
                       </div>
                       <div className="space-y-1.5">
                          <p className="text-[10px] text-primary-500 uppercase font-bold tracking-widest font-mono">Registry</p>
                          <p className="text-sm text-accent-purple font-bold uppercase italic">Polygon Network</p>
                       </div>
                       <div className="space-y-1.5">
                          <p className="text-[10px] text-primary-500 uppercase font-bold tracking-widest font-mono">Detection</p>
                          <p className="text-sm text-primary-50 font-bold">AI Latency (~420ms)</p>
                       </div>
                       <div className="space-y-1.5">
                          <p className="text-[10px] text-primary-500 uppercase font-bold tracking-widest font-mono">Scan Freq</p>
                          <p className="text-sm text-accent-primary font-bold uppercase italic">Daily Autonomous</p>
                       </div>
                    </CardContent>
                 </Card>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <CardFooter className="p-8 border-t border-primary-600/30 flex justify-between bg-black/30 mt-auto">
          <Button variant="ghost" onClick={handleBack} disabled={currentStep === 1 || isUploading} className="px-8 border-primary-700 font-bold uppercase tracking-widest text-[10px]">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          {currentStep < 4 ? (
            <Button onClick={handleNext} disabled={isUploading} className="px-12 rounded-xl h-14 font-bold uppercase tracking-[0.2em] text-xs">
              Continue
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button className="px-16 rounded-xl h-14 gradient-primary glow-emerald border-none shadow-xl font-bold uppercase tracking-[0.2em] text-xs" onClick={handleFinalize}>
              Execute Registration
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
