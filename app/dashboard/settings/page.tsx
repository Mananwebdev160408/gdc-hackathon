"use client"

import * as React from "react"
import { 
  User, 
  Building2, 
  Bell, 
  Shield, 
  Key, 
  CreditCard, 
  LogOut, 
  Plus, 
  Copy, 
  RefreshCw,
  Trash2,
  Check
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card"
import { Input } from "@/components/ui/Input"
import { Label } from "@/components/ui/Label"
import { Switch } from "@/components/ui/Switch"
import { Badge } from "@/components/ui/Badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/Select"

const apiKeys = [
  { name: "Production Key", key: "sk_live_0482...", created: "2024-01-12", status: "Active" },
  { name: "Staging Test", key: "sk_test_9941...", created: "2024-03-01", status: "Active" },
];

export default function SettingsPage() {
  const [copied, setCopied] = React.useState<string | null>(null);

  const handleCopy = (id: string) => {
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold font-display text-white italic uppercase">Platform Configuration</h1>
        <p className="text-primary-400 mt-1">Manage your account, organization rules, and integration endpoints.</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
         <TabsList className="bg-primary-800/50 border-primary-600 mb-8 h-12">
            <TabsTrigger value="profile" className="gap-2 px-6">
               <User className="h-4 w-4" />
               Profile
            </TabsTrigger>
            <TabsTrigger value="scanning" className="gap-2 px-6">
               <Shield className="h-4 w-4" />
               Scanning
            </TabsTrigger>
            <TabsTrigger value="api" className="gap-2 px-6">
               <Key className="h-4 w-4" />
               API Keys
            </TabsTrigger>
            <TabsTrigger value="billing" className="gap-2 px-6">
               <CreditCard className="h-4 w-4" />
               Billing
            </TabsTrigger>
         </TabsList>

         <TabsContent value="profile" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-8">
               <div className="md:col-span-1 space-y-4">
                  <h3 className="text-xl font-bold text-white italic uppercase tracking-tight">Personal Details</h3>
                  <p className="text-sm text-primary-400">Update your account information and how you appear on the platform.</p>
               </div>
               <Card className="md:col-span-2 bg-primary-700/30 border-primary-600/50">
                  <CardContent className="p-8 space-y-6">
                     <div className="flex items-center gap-6 pb-6 border-b border-primary-600/50">
                        <div className="h-20 w-20 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple text-3xl font-bold border-2 border-accent-purple/50">
                           JD
                        </div>
                        <div className="space-y-2">
                           <Button variant="secondary" size="sm">Change Avatar</Button>
                           <p className="text-[10px] text-primary-500 uppercase font-bold tracking-widest">JPG, GIF or PNG. 1MB max.</p>
                        </div>
                     </div>
                     <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <Label>Full Name</Label>
                           <Input defaultValue="John Doe" />
                        </div>
                        <div className="space-y-2">
                           <Label>Email Address</Label>
                           <Input defaultValue="john.doe@premierleague.com" />
                        </div>
                        <div className="space-y-2">
                           <Label>Phone Number</Label>
                           <Input defaultValue="+1 (555) 123-4567" />
                        </div>
                        <div className="space-y-2">
                           <Label>Job Title</Label>
                           <Input defaultValue="Rights Management Director" />
                        </div>
                     </div>
                  </CardContent>
                  <CardFooter className="bg-black/10 p-4 px-8 border-t border-primary-600/50 flex justify-end">
                     <Button size="sm">Save Changes</Button>
                  </CardFooter>
               </Card>
            </div>
         </TabsContent>

         <TabsContent value="scanning" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-8">
               <div className="md:col-span-1 space-y-4">
                  <h3 className="text-xl font-bold text-white italic uppercase tracking-tight">Default Preferences</h3>
                  <p className="text-sm text-primary-400">Configure how the autonomous agents scan platforms for new assets.</p>
               </div>
               <Card className="md:col-span-2 bg-primary-700/30 border-primary-600/50">
                  <CardContent className="p-8 space-y-8">
                     <div className="space-y-4">
                        <Label>Automated Scanning Platforms</Label>
                        <div className="grid sm:grid-cols-2 gap-4">
                           {['YouTube', 'Instagram', 'X (Twitter)', 'TikTok', 'Facebook', 'Twitch'].map(p => (
                              <div key={p} className="flex items-center justify-between p-4 rounded-lg bg-primary-800 border border-primary-600">
                                 <span className="text-sm font-semibold">{p}</span>
                                 <Switch defaultChecked={p !== 'Twitch'} />
                              </div>
                           ))}
                        </div>
                     </div>
                     
                     <div className="h-px bg-primary-600 w-full" />

                     <div className="grid sm:grid-cols-2 gap-8">
                        <div className="space-y-2">
                           <Label>Default Sensitivity</Label>
                           <Select defaultValue="high">
                              <SelectTrigger>
                                 <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                 <SelectItem value="low">Low (Fewer False Positives)</SelectItem>
                                 <SelectItem value="mid">Balanced</SelectItem>
                                 <SelectItem value="high">High (Maximum Detection)</SelectItem>
                              </SelectContent>
                           </Select>
                        </div>
                        <div className="space-y-2">
                           <Label>Detection Notifications</Label>
                           <Select defaultValue="inst">
                              <SelectTrigger>
                                 <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                 <SelectItem value="inst">Instant Alerts</SelectItem>
                                 <SelectItem value="daily">Daily Digest</SelectItem>
                                 <SelectItem value="crit">Critical Only</SelectItem>
                              </SelectContent>
                           </Select>
                        </div>
                     </div>
                  </CardContent>
               </Card>
            </div>
         </TabsContent>

         <TabsContent value="api" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-8">
               <div className="md:col-span-1 space-y-4">
                  <h3 className="text-xl font-bold text-white italic uppercase tracking-tight">Access Tokens</h3>
                  <p className="text-sm text-primary-400">Manage API keys to integrate the protection engine into your custom MAM systems.</p>
                  <Button variant="secondary" size="sm" className="w-full">
                     <FileText className="h-4 w-4 mr-2" />
                     API Documentation
                  </Button>
               </div>
               <div className="md:col-span-2 space-y-6">
                  <Card className="bg-primary-700/30 border-primary-600/50 overflow-hidden">
                     <table className="w-full text-left text-sm">
                        <thead className="bg-primary-800 text-[10px] uppercase font-bold tracking-widest text-primary-400 border-b border-primary-600">
                           <tr>
                              <th className="px-6 py-4">Name</th>
                              <th className="px-6 py-4">Key ID</th>
                              <th className="px-6 py-4">Created</th>
                              <th className="px-6 py-4 text-right">Actions</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-primary-600">
                           {apiKeys.map((k) => (
                              <tr key={k.name} className="hover:bg-primary-900/40 transition-colors">
                                 <td className="px-6 py-4 font-bold text-primary-50">{k.name}</td>
                                 <td className="px-6 py-4 font-mono text-xs text-primary-400">{k.key}</td>
                                 <td className="px-6 py-4 text-primary-500 text-xs">{k.created}</td>
                                 <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                       <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleCopy(k.name)}>
                                          {copied === k.name ? <Check className="h-4 w-4 text-accent-primary" /> : <Copy className="h-4 w-4" />}
                                       </Button>
                                       <Button variant="ghost" size="icon" className="h-8 w-8 text-primary-500 hover:text-accent-danger">
                                          <Trash2 className="h-4 w-4" />
                                       </Button>
                                    </div>
                                 </td>
                              </tr>
                           ))}
                        </tbody>
                     </table>
                     <div className="p-4 bg-black/10 border-t border-primary-600/50 flex justify-center">
                        <Button variant="ghost" className="gap-2 text-xs">
                           <Plus className="h-4 w-4" />
                           Generate New API Key
                        </Button>
                     </div>
                  </Card>
               </div>
            </div>
         </TabsContent>

         <TabsContent value="billing">
            <div className="py-24 flex flex-col items-center justify-center space-y-6">
               <CreditCard className="h-16 w-16 text-primary-600 opacity-20" />
               <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-white uppercase italic font-display underline decoration-accent-purple decoration-4 underline-offset-8">Enterprise Tier</h3>
                  <p className="text-primary-400">Your organization is currently on a multi-year enterprise partnership.</p>
               </div>
               <Badge variant="premium" className="px-6 py-1.5 uppercase tracking-widest text-xs italic">UNLIMITED SCANNING NODES</Badge>
            </div>
         </TabsContent>
      </Tabs>
      
      <div className="pt-12 border-t border-primary-700 flex justify-between items-center">
         <div className="flex items-center gap-4 text-xs text-primary-500">
            <span>Node Version: 16.2.3</span>
            <span>Edge Cluster: US-EAST-1</span>
         </div>
         <Button variant="ghost" className="text-accent-danger hover:bg-accent-danger/10 hover:text-accent-danger">
            <LogOut className="h-4 w-4 mr-2" />
            Logout Session
         </Button>
      </div>
    </div>
  );
}

function FileText({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <line x1="10" y1="9" x2="8" y2="9"/>
    </svg>
  );
}
