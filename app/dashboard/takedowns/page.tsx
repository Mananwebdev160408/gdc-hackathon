"use client"

import * as React from "react"
import { 
  Gavel, 
  Search, 
  ShieldCheck, 
  ExternalLink, 
  FileText, 
  Send, 
  Clock, 
  ChevronRight,
  Download,
  AlertCircle,
  CheckCircle2
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { Textarea } from "@/components/ui/Textarea"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/Select"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/Dialog"
import { cn } from "../../../lib/utils"

const takedownHistory = [
  {
    id: "TK-0482",
    asset: "Lakers Highlights Q4",
    platform: "YouTube",
    type: "DMCA",
    status: "Completed",
    date: "2024-03-12",
    evidence: "Verified"
  },
  {
    id: "TK-0481",
    asset: "Mbappe Goal PSG",
    platform: "Instagram",
    type: "DMCA",
    status: "In Progress",
    date: "2024-03-11",
    evidence: "Verified"
  },
  {
    id: "TK-0480",
    asset: "F1 Monaco Start",
    platform: "X (Twitter)",
    type: "Legal Notice",
    status: "Under Review",
    date: "2024-03-10",
    evidence: "Manual Review"
  }
];

export default function TakedownsPage() {
  const [isGenerating, setIsGenerating] = React.useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display text-white italic uppercase">Rights Enforcement</h1>
          <p className="text-primary-400 mt-1">Manage DMCA notices and legal takedown requests globally.</p>
        </div>
        <Dialog>
           <DialogTrigger asChild>
             <Button className="w-full md:w-auto">
               <Gavel className="h-4 w-4 mr-2" />
               New Takedown Request
             </Button>
           </DialogTrigger>
           <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Generate Takedown Notice</DialogTitle>
                <DialogDescription>Submit a formal copyright enforcement request to the infringing platform.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                 <div className="space-y-2">
                    <Label>Select Infringing Content</Label>
                    <Select defaultValue="match-1">
                       <SelectTrigger>
                          <SelectValue />
                       </SelectTrigger>
                       <SelectContent>
                          <SelectItem value="match-1">youtube.com/watch?v=xyz789 (98% Similarity)</SelectItem>
                          <SelectItem value="match-2">instagram.com/reels/abc123 (92% Similarity)</SelectItem>
                       </SelectContent>
                    </Select>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <Label>Notice Type</Label>
                       <Select defaultValue="dmca">
                          <SelectTrigger>
                             <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                             <SelectItem value="dmca">Standard DMCA (US)</SelectItem>
                             <SelectItem value="eu">Article 17 (EU)</SelectItem>
                             <SelectItem value="legal">Custom Legal Demand</SelectItem>
                          </SelectContent>
                       </Select>
                    </div>
                    <div className="space-y-2">
                       <Label>Severity</Label>
                       <Badge variant="danger" className="h-10 w-full justify-center">Critical Infringement</Badge>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <Label>Additional Context / Reason</Label>
                    <Textarea placeholder="Describe the violation as per platform guidelines..." />
                 </div>
                 <div className="flex items-center gap-3 p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                    <ShieldCheck className="h-5 w-5 text-accent-primary" />
                    <div className="text-xs">
                       <p className="text-primary-50 font-bold uppercase tracking-wider">Blockchain Ownership Proof Attached</p>
                       <p className="text-primary-400">Tx: 0x7f...8a2 | Polygon POS Network</p>
                    </div>
                 </div>
              </div>
              <DialogFooter>
                 <Button variant="ghost">Save Draft</Button>
                 <Button onClick={() => { setIsGenerating(true); setTimeout(() => setIsGenerating(false), 2000); }}>
                    {isGenerating ? "Processing..." : "Dispatch Notice"}
                    <Send className="ml-2 h-4 w-4" />
                 </Button>
              </DialogFooter>
           </DialogContent>
        </Dialog>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
         {/* Takedown Stats */}
         <Card className="lg:col-span-1 bg-primary-700/30 border-primary-600/50">
            <CardHeader>
               <CardTitle className="text-lg font-display italic">ENFORCEMENT KPI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-1.5">
                   <div className="flex justify-between items-center">
                      <span className="text-xs text-primary-400 uppercase tracking-widest font-bold">Success Rate</span>
                      <span className="text-sm font-bold text-accent-primary font-mono">92.4%</span>
                   </div>
                   <div className="h-2 w-full bg-primary-800 rounded-full overflow-hidden">
                      <div className="h-full bg-accent-primary w-[92%]" />
                   </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                   <div className="p-4 rounded-xl bg-primary-800 border border-primary-600">
                      <p className="text-[10px] text-primary-500 uppercase font-bold">Total Sent</p>
                      <p className="text-2xl font-bold text-primary-50 font-display italic">482</p>
                   </div>
                   <div className="p-4 rounded-xl bg-primary-800 border border-primary-600">
                      <p className="text-[10px] text-primary-500 uppercase font-bold">Resolved</p>
                      <p className="text-2xl font-bold text-accent-primary font-display italic">445</p>
                   </div>
                </div>

                <div className="p-4 rounded-xl bg-primary-900 border border-accent-danger/20 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <AlertCircle className="h-5 w-5 text-accent-danger" />
                      <div>
                         <p className="text-sm font-bold text-white uppercase italic">Attested Claims</p>
                         <p className="text-[10px] text-primary-400">3 counter-notices active</p>
                      </div>
                   </div>
                   <ChevronRight className="h-4 w-4 text-primary-500" />
                </div>
            </CardContent>
         </Card>

         {/* History Table */}
         <Card className="lg:col-span-2 bg-primary-700/30 border-primary-600/50 overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between">
               <div>
                  <CardTitle className="text-lg font-display italic">TAKEDOWN LOGS</CardTitle>
                  <CardDescription>Track the status of all legal enforcement actions.</CardDescription>
               </div>
               <Button variant="ghost" size="sm" className="text-xs">
                  <Download className="h-3.5 w-3.5 mr-2" />
                  Export History
               </Button>
            </CardHeader>
            <div className="overflow-x-auto">
               <table className="w-full text-left text-sm">
                  <thead className="bg-primary-800/80 text-[10px] uppercase font-bold tracking-widest text-primary-400 border-b border-primary-600">
                     <tr>
                        <th className="px-6 py-4">Reference</th>
                        <th className="px-6 py-4">Target Asset</th>
                        <th className="px-6 py-4">Platform</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4 text-right">Evidence</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-primary-600 text-xs">
                     {takedownHistory.map((tk) => (
                        <tr key={tk.id} className="hover:bg-primary-900/40 transition-colors">
                           <td className="px-6 py-4 font-mono text-primary-300 font-bold">{tk.id}</td>
                           <td className="px-6 py-4 font-semibold text-primary-50">{tk.asset}</td>
                           <td className="px-6 py-4 text-primary-400">{tk.platform}</td>
                           <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                 {tk.status === "Completed" ? (
                                    <CheckCircle2 className="h-3.5 w-3.5 text-accent-primary" />
                                 ) : (
                                    <Clock className="h-3.5 w-3.5 text-accent-tertiary" />
                                 )}
                                 <span className={cn(
                                    "font-medium tracking-tight",
                                    tk.status === "Completed" ? "text-accent-primary" : "text-primary-300"
                                 )}>{tk.status}</span>
                              </div>
                           </td>
                           <td className="px-6 py-4 text-primary-500 font-mono">{tk.date}</td>
                           <td className="px-6 py-4 text-right">
                              <Badge variant={tk.evidence === "Verified" ? "success" : "info"} className="text-[9px] px-1.5 py-0">
                                 {tk.evidence}
                              </Badge>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </Card>
      </div>

      {/* Takedown Process Walkthrough */}
      <h2 className="text-xl font-bold font-display text-white uppercase italic tracking-wider pt-8">The Takedown Pipeline</h2>
      <div className="grid md:grid-cols-3 gap-8">
         <div className="p-6 rounded-xl bg-primary-800 border border-primary-700 space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-2 w-full bg-accent-primary/20" />
            <div className="h-10 w-10 text-accent-primary bg-accent-primary/5 rounded-lg flex items-center justify-center border border-accent-primary/20 font-mono font-bold">01</div>
            <h4 className="font-bold text-white italic uppercase tracking-tight">AI Matching</h4>
            <p className="text-xs text-primary-400 leading-relaxed">System identifies a match based on temporal fingerprint and CNN embeddings with Similarity Score &gt; 95%.</p>
         </div>
         <div className="p-6 rounded-xl bg-primary-800 border border-primary-700 space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-2 w-full bg-accent-purple/20" />
            <div className="h-10 w-10 text-accent-purple bg-accent-purple/5 rounded-lg flex items-center justify-center border border-accent-purple/20 font-mono font-bold">02</div>
            <h4 className="font-bold text-white italic uppercase tracking-tight">Blockchain Proof</h4>
            <p className="text-xs text-primary-400 leading-relaxed">Registry fetches the immutable timestamp and ownership certificate from the Polygon Mainnet to append to the legal notice.</p>
         </div>
         <div className="p-6 rounded-xl bg-primary-800 border border-primary-700 space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 h-2 w-full bg-accent-secondary/20" />
            <div className="h-10 w-10 text-accent-secondary bg-accent-secondary/5 rounded-lg flex items-center justify-center border border-accent-secondary/20 font-mono font-bold">03</div>
            <h4 className="font-bold text-white italic uppercase tracking-tight">System Dispatch</h4>
            <p className="text-xs text-primary-400 leading-relaxed">Formal DMCA or platform-specific notice is dispatched via API or secure mail with a tracking ID and follow-up sequence.</p>
         </div>
      </div>
    </div>
  );
}
