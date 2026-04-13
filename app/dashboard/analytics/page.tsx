"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { 
  BarChart3, 
  PieChart as PieChartIcon, 
  TrendingUp, 
  Globe, 
  Calendar,
  Filter,
  Download,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line
} from 'recharts';
import { Badge } from "@/components/ui/Badge"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/Select"
import { WorldMap } from "@/components/ui/WorldMap"

const protectionData = [
  { name: 'Jan', protected: 400, matches: 240 },
  { name: 'Feb', protected: 520, matches: 300 },
  { name: 'Mar', protected: 680, matches: 280 },
  { name: 'Apr', protected: 950, matches: 450 },
  { name: 'May', protected: 1100, matches: 580 },
  { name: 'Jun', protected: 1284, matches: 620 },
];

const platformData = [
  { name: 'YouTube', value: 45, color: '#ef4444' },
  { name: 'Instagram', value: 25, color: '#ec4899' },
  { name: 'X (Twitter)', value: 20, color: '#f9fafb' },
  { name: 'Other', value: 10, color: '#6b7280' },
];

const topAssets = [
  { name: 'Lakers Highlights', matches: 542 },
  { name: 'Super Bowl Play', matches: 412 },
  { name: 'Mbappe Goal', matches: 320 },
  { name: 'F1 Monaco Start', matches: 280 },
  { name: 'Wimbledon Final', matches: 150 },
];

const accuracyData = [
  { day: 1, acc: 98.2 },
  { day: 2, acc: 98.5 },
  { day: 3, acc: 97.9 },
  { day: 4, acc: 99.1 },
  { day: 5, acc: 99.4 },
  { day: 6, acc: 99.8 },
  { day: 7, acc: 99.9 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function AnalyticsPage() {
  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold font-display text-white italic uppercase">Intelligence & Insights</h1>
          <p className="text-primary-400 mt-1">Deep analysis of content protection efficacy and platform reach.</p>
        </motion.div>
        <motion.div variants={itemVariants} className="flex gap-3">
           <Select defaultValue="90">
             <SelectTrigger className="w-[180px] bg-primary-800 border-primary-600">
               <Calendar className="h-4 w-4 mr-2" />
               <SelectValue />
             </SelectTrigger>
             <SelectContent>
                <SelectItem value="7">Last 7 Days</SelectItem>
                <SelectItem value="30">Last 30 Days</SelectItem>
                <SelectItem value="90">Last 90 Days</SelectItem>
             </SelectContent>
           </Select>
           <Button variant="secondary">
              <Download className="h-4 w-4 mr-2" />
              Export PDF
           </Button>
        </motion.div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {[
           { label: "Total Protected IP", value: "1.2M+", trend: "14%", type: "success" as const },
           { label: "Detection Latency", value: "420ms", trend: "8%", type: "success" as const },
           { label: "Enforcement Rate", value: "94.8%", trend: "Stable", type: "info" as const }
         ].map((stat, i) => (
           <motion.div key={i} variants={itemVariants}>
              <Card className="bg-primary-700/30 border-primary-600/50">
                 <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                       <div className="space-y-1">
                          <p className="text-xs text-primary-500 uppercase font-bold tracking-widest font-mono">{stat.label}</p>
                          <p className={`text-4xl font-bold font-display italic tracking-tight ${i === 1 ? 'text-accent-primary' : i === 2 ? 'text-accent-purple' : 'text-white'}`}>{stat.value}</p>
                       </div>
                       <Badge variant={stat.type} className="gap-1 px-1.5 font-bold">
                          {stat.trend.includes('%') && <ArrowUpRight className="h-3 w-3" />}
                          {stat.trend}
                       </Badge>
                    </div>
                 </CardContent>
              </Card>
           </motion.div>
         ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
         {/* Main Growth Chart */}
         <motion.div variants={itemVariants}>
            <Card className="bg-primary-700/30 border-primary-600/50">
               <CardHeader>
                  <CardTitle className="text-lg font-display italic tracking-wider">PROTECTION GROWTH VS MATCHES</CardTitle>
                  <CardDescription>Visualizing asset registration against found unauthorized re-uploads.</CardDescription>
               </CardHeader>
               <CardContent className="h-[350px] pt-4 min-h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={protectionData}>
                        <defs>
                           <linearGradient id="colorProtected" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                           </linearGradient>
                           <linearGradient id="colorMatches" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                           </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                        <Tooltip 
                          contentStyle={{backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)'}} 
                          itemStyle={{fontSize: '12px', fontWeight: 'bold'}}
                        />
                        <Area type="monotone" dataKey="protected" stroke="#8b5cf6" fill="url(#colorProtected)" strokeWidth={3} />
                        <Area type="monotone" dataKey="matches" stroke="#10b981" fill="url(#colorMatches)" strokeWidth={3} />
                     </AreaChart>
                  </ResponsiveContainer>
               </CardContent>
            </Card>
         </motion.div>

         {/* platform Distribution */}
         <motion.div variants={itemVariants}>
            <Card className="bg-primary-700/30 border-primary-600/50 h-full">
               <CardHeader>
                  <CardTitle className="text-lg font-display italic tracking-wider">PLATFORM DISTRIBUTION</CardTitle>
                  <CardDescription>Where your content is most frequently detected.</CardDescription>
               </CardHeader>
               <CardContent className="h-[350px] flex items-center pt-4 min-h-[350px] relative">
                  <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                        <Pie
                           data={platformData}
                           cx="50%"
                           cy="50%"
                           innerRadius={60}
                           outerRadius={90}
                           paddingAngle={5}
                           dataKey="value"
                        >
                           {platformData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                           ))}
                        </Pie>
                        <Tooltip />
                     </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-4 pr-6 shrink-0">
                     {platformData.map((p) => (
                        <div key={p.name} className="flex items-center gap-3">
                           <div className="h-3 w-3 rounded-full shadow-[0_0_8px_currentColor]" style={{backgroundColor: p.color, color: p.color}} />
                           <span className="text-[10px] text-primary-400 font-bold uppercase tracking-wider">{p.name}</span>
                           <span className="text-xs font-bold text-white ml-auto font-mono">{p.value}%</span>
                        </div>
                     ))}
                  </div>
               </CardContent>
            </Card>
         </motion.div>

         {/* Top Assets */}
         <motion.div variants={itemVariants}>
            <Card className="bg-primary-700/30 border-primary-600/50">
               <CardHeader>
                  <CardTitle className="text-lg font-display italic">MOST TARGETED ASSETS</CardTitle>
                  <CardDescription>Top 5 assets with highest match alerts.</CardDescription>
               </CardHeader>
               <CardContent className="h-[350px] pt-4 min-h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={topAssets} layout="vertical" margin={{ left: -20, right: 20 }}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#f9fafb', fontSize: 11, fontWeight: 'bold'}} width={120} />
                        <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                        <Bar dataKey="matches" fill="#06b6d4" radius={[0, 4, 4, 0]} barSize={24} />
                     </BarChart>
                  </ResponsiveContainer>
               </CardContent>
            </Card>
         </motion.div>

         {/* Accuracy Line Chart */}
         <motion.div variants={itemVariants}>
            <Card className="bg-primary-700/30 border-primary-600/50">
               <CardHeader>
                  <CardTitle className="text-lg font-display italic">SYSTEM ACCURACY LOGS</CardTitle>
                  <CardDescription>Model precision and match confidence over time.</CardDescription>
               </CardHeader>
               <CardContent className="h-[350px] pt-4 min-h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                     <LineChart data={accuracyData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} domain={[97, 100]} />
                        <Tooltip />
                        <Line 
                           type="monotone" 
                           dataKey="acc" 
                           stroke="#10b981" 
                           strokeWidth={3} 
                           dot={{fill: '#10b981', r: 4, strokeWidth: 0}} 
                           activeDot={{r: 6, stroke: '#10b981', strokeWidth: 2, fill: '#111827'}}
                        />
                     </LineChart>
                  </ResponsiveContainer>
               </CardContent>
            </Card>
         </motion.div>
      </div>

      {/* Advanced Global Heatmap */}
      <motion.div variants={itemVariants}>
        <Card className="bg-primary-700/30 border-primary-600/50 overflow-hidden">
           <CardHeader className="border-b border-primary-600/50">
              <div className="flex items-center justify-between">
                 <div>
                    <CardTitle className="text-lg font-display italic tracking-wider">DETECTION GEOGRAPHY</CardTitle>
                    <CardDescription>Regional infringement patterns detected by global scanning nodes.</CardDescription>
                 </div>
                 <div className="flex gap-2">
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-primary/5 border border-accent-primary/20">
                       <div className="h-1.5 w-1.5 rounded-full bg-accent-primary animate-pulse" />
                       <span className="text-[10px] font-bold text-accent-primary uppercase tracking-widest">Live telemetry</span>
                    </div>
                 </div>
              </div>
           </CardHeader>
           <CardContent className="p-8">
              <WorldMap />
           </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
