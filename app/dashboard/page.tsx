"use client";

import { 
  Shield, 
  Radar, 
  Activity, 
  AlertTriangle,
  TrendingUp,
  Clock,
  ExternalLink,
  ChevronRight,
  Play,
  FileText,
  CheckCircle2,
  XCircle
} from "lucide-react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Mon', matches: 12 },
  { name: 'Tue', matches: 19 },
  { name: 'Wed', matches: 15 },
  { name: 'Thu', matches: 32 },
  { name: 'Fri', matches: 28 },
  { name: 'Sat', matches: 45 },
  { name: 'Sun', matches: 38 },
];

const stats = [
  {
    label: "Total Assets",
    value: "1,284",
    trend: "+12%",
    icon: Shield,
    color: "text-accent-secondary"
  },
  {
    label: "Active Scans",
    value: "42",
    trend: "Live",
    icon: Radar,
    color: "text-accent-primary"
  },
  {
    label: "Matches Found",
    value: "156",
    trend: "+24%",
    icon: TrendingUp,
    color: "text-accent-tertiary"
  },
  {
    label: "Active Alerts",
    value: "12",
    trend: "High",
    icon: AlertTriangle,
    color: "text-accent-danger"
  }
];

const recentActivity = [
  {
    id: 1,
    asset: "Lakers vs Celtics - Q4 Highlights",
    platform: "YouTube",
    status: "Matched",
    similarity: "98%",
    time: "2 mins ago",
    thumbnail: "bg-primary-600"
  },
  {
    id: 2,
    asset: "F1 Monaco Grand Prix Start",
    platform: "Instagram",
    status: "Monitoring",
    similarity: "-",
    time: "15 mins ago",
    thumbnail: "bg-primary-600"
  },
  {
    id: 3,
    asset: "Super Bowl Halftime Show",
    platform: "Twitter",
    status: "Takedown Sent",
    similarity: "100%",
    time: "1 hour ago",
    thumbnail: "bg-primary-600"
  },
  {
    id: 4,
    asset: "Wimbledon Final Match Point",
    platform: "Twitter",
    status: "Matched",
    similarity: "85%",
    time: "3 hours ago",
    thumbnail: "bg-primary-600"
  }
];

import * as React from "react";

export default function DashboardPage() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">

      {/* Welcome Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold font-display text-white italic">DASHBOARD OVERVIEW</h1>
          <p className="text-primary-400 mt-1">Real-time protection status for your digital media empire.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" size="sm">
            <Clock className="h-4 w-4 mr-2" />
            Last 24 Hours
          </Button>
          <Button size="sm">
            <Play className="h-4 w-4 mr-2" />
            Run Global Scan
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx} hover className="border-primary-600/50 bg-primary-700/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg bg-primary-800 ring-1 ring-primary-500`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <Badge variant={stat.label === "Active Alerts" ? "danger" : "info"} className="font-mono">
                  {stat.trend}
                </Badge>
              </div>
              <div className="mt-4">
                <p className="text-sm text-primary-400 uppercase tracking-wider font-semibold">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-1 font-display tracking-tight">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Detection Chart */}
        <Card className="lg:col-span-2 border-primary-600/50 bg-primary-700/30">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-display italic">DETECTION ACTIVITY</CardTitle>
                <CardDescription>Unauthorized matches found across all platforms</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                 <div className="flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-accent-primary" />
                    <span className="text-[10px] text-primary-300 uppercase">Matches</span>
                 </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-[300px] min-h-[300px] w-full pt-4 relative">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorMatches" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#9ca3af', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#9ca3af', fontSize: 12 }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      borderColor: '#374151',
                      borderRadius: '8px',
                      color: '#f9fafb'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="matches" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorMatches)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full bg-primary-800/20 animate-pulse rounded-lg flex items-center justify-center">
                <span className="text-xs text-primary-500 uppercase tracking-widest">Initalizing Threat Matrix...</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Alerts */}
        <Card className="border-primary-600/50 bg-primary-700/30">
          <CardHeader>
             <CardTitle className="text-lg font-display italic">CRITICAL ALERTS</CardTitle>
             <CardDescription>Immediate action required</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 p-3 rounded-lg bg-primary-800/50 border border-primary-600/50 hover:border-accent-danger/30 transition-all cursor-pointer group">
                  <div className="h-10 w-10 shrink-0 rounded bg-accent-danger/10 flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5 text-accent-danger" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <p className="text-sm font-semibold text-primary-50 truncate">High Similarity Match</p>
                    <p className="text-[10px] text-primary-400">Viral potential detected on TikTok</p>
                    <div className="flex items-center gap-2 mt-1">
                       <span className="text-[10px] font-mono text-accent-danger">0.89 Score</span>
                       <span className="text-[10px] text-primary-500">•</span>
                       <span className="text-[10px] text-primary-500">4m ago</span>
                    </div>
                  </div>
                </div>
             ))}
             <Button variant="ghost" className="w-full text-xs" size="sm">
               View All Alerts
               <ChevronRight className="h-4 w-4 ml-1" />
             </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Table */}
      <Card className="border-primary-600/50 bg-primary-700/30 overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg font-display italic">REAL-TIME MONITORING</CardTitle>
            <CardDescription>Live feed of asset scanning and match status</CardDescription>
          </div>
          <Button variant="secondary" size="sm" asChild>
            <a href="/dashboard/monitor">Full Monitor View</a>
          </Button>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-primary-800/50 text-[10px] uppercase tracking-wider text-primary-400 border-y border-primary-600">
              <tr>
                <th className="px-6 py-4 font-semibold">Asset Detail</th>
                <th className="px-6 py-4 font-semibold">Platform</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Similarity</th>
                <th className="px-6 py-4 font-semibold">Activity Time</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary-600">
              {recentActivity.map((activity) => (
                <tr key={activity.id} className="hover:bg-primary-900/40 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className={`h-10 w-16 rounded ${activity.thumbnail} flex items-center justify-center ring-1 ring-white/5`}>
                        <FileText className="h-4 w-4 text-primary-400" />
                      </div>
                      <Link href={`/dashboard/assets/${activity.id}`}>
                        <span className="font-medium text-primary-50 truncate max-w-[200px] hover:text-accent-primary cursor-pointer transition-colors">{activity.asset}</span>
                      </Link>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className="border-primary-500 text-primary-300">
                      {activity.platform}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       {activity.status === "Matched" && <CheckCircle2 className="h-4 w-4 text-accent-tertiary" />}
                       {activity.status === "Monitoring" && <div className="h-2 w-2 rounded-full bg-accent-primary animate-pulse" />}
                       {activity.status === "Takedown Sent" && <CheckCircle2 className="h-4 w-4 text-accent-primary" />}
                       <span className={activity.status === "Matched" ? "text-accent-tertiary" : "text-primary-300"}>
                        {activity.status}
                       </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs">
                    {activity.similarity !== "-" ? (
                       <span className={parseInt(activity.similarity) > 90 ? "text-accent-danger font-bold" : "text-primary-300"}>
                         {activity.similarity}
                       </span>
                    ) : (
                      <span className="text-primary-500">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-primary-400 text-xs">
                    {activity.time}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                       <ExternalLink className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
