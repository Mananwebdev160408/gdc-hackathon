"use client"

import * as React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Search, 
  Filter, 
  LayoutGrid, 
  List, 
  Plus, 
  MoreVertical, 
  ExternalLink, 
  Trash2, 
  Video,
  Image as ImageIcon,
  ShieldAlert,
  ChevronRight
} from "lucide-react"
import { cn } from "../../../lib/utils"
import { useAppContext } from "../../../context/AppContext"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Card, CardContent } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/Select"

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

export default function AssetsPage() {
  const { assets, removeAsset } = useAppContext();
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div variants={itemVariants}>
          <h1 className="text-3xl font-bold font-display text-white italic uppercase">Asset Repository</h1>
          <p className="text-primary-400 mt-1">Manage and monitor all your fingerprint-protected media.</p>
        </motion.div>
        <motion.div variants={itemVariants}>
          <Button onClick={() => window.location.href = '/dashboard/upload'} className="w-full md:w-auto gradient-primary glow-emerald border-none shadow-lg">
            <Plus className="h-4 w-4 mr-2" />
            Register New Asset
          </Button>
        </motion.div>
      </div>

      {/* Toolbar */}
      <motion.div variants={itemVariants}>
        <Card className="bg-primary-700/30 border-primary-600/50 backdrop-blur-md">
          <CardContent className="p-4 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary-400" />
              <Input 
                placeholder="Search by title, hash, or platform..." 
                className="pl-10"
              />
            </div>
            
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <Select defaultValue="all">
                <SelectTrigger className="w-full sm:w-[140px] bg-primary-800 border-primary-600">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="scanning">Scanning</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="all">
                <SelectTrigger className="w-full sm:w-[140px] bg-primary-800 border-primary-600">
                  <SelectValue placeholder="Platform" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Platforms</SelectItem>
                  <SelectItem value="youtube">YouTube</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="twitter">X (Twitter)</SelectItem>
                </SelectContent>
              </Select>

              <div className="h-8 w-px bg-primary-600 hidden sm:block mx-1" />

              <div className="flex bg-primary-800 rounded-lg p-1 items-center border border-primary-600">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setViewMode("grid")}
                  className={viewMode === "grid" ? "bg-primary-700 text-accent-primary" : "text-primary-400"}
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setViewMode("list")}
                  className={viewMode === "list" ? "bg-primary-700 text-accent-primary" : "text-primary-400"}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Assets Display */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {assets.map((asset, idx) => (
            <motion.div 
              key={asset.id} 
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group"
            >
              <Card hover className="border-primary-600/50 bg-primary-700/30 overflow-hidden relative">
                 <div className={cn(
                   "aspect-video w-full relative flex items-center justify-center transition-transform duration-700 group-hover:scale-110",
                   asset.thumbnail
                 )}>
                    {asset.type === "Video" ? <Video className="h-10 w-10 text-primary-400/50" /> : <ImageIcon className="h-10 w-10 text-primary-400/50" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-3 left-3">
                      <Badge variant={asset.status === "Critical" ? "danger" : asset.status === "Scanning" ? "warning" : "success"}>
                         {asset.status}
                      </Badge>
                    </div>
                 </div>
                 <CardContent className="p-4 space-y-3 relative bg-primary-900/40 backdrop-blur-sm mt-[-1px]">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-semibold text-primary-50 line-clamp-2 leading-snug text-xs uppercase tracking-wider">{asset.title}</h3>
                      <Button variant="ghost" size="icon" className="h-8 w-8 -mt-1 hover:bg-primary-700">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between text-[10px] text-primary-400 font-mono">
                      <span className="uppercase tracking-widest bg-primary-800 px-1.5 py-0.5 rounded border border-primary-600">{asset.platform}</span>
                      <span>{asset.date}</span>
                    </div>

                    <div className="h-px bg-primary-600/50 w-full" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                         <ShieldAlert className={asset.matches > 50 ? "text-accent-danger h-4 w-4" : "text-accent-primary h-4 w-4"} />
                         <span className="text-sm font-bold text-primary-50">{asset.matches} <span className="text-[10px] text-primary-400 font-normal uppercase tracking-wider">Matches</span></span>
                      </div>
                      <Button variant="ghost" size="sm" className="h-8 px-2 text-primary-300 hover:text-accent-primary group/btn text-[10px] uppercase font-bold tracking-widest" asChild>
                        <Link href={`/dashboard/assets/${asset.id}`}>
                           Details
                           <ChevronRight className="h-3 w-3 ml-1 transform group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                 </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div variants={itemVariants}>
          <Card className="bg-primary-700/30 border-primary-600/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                 <thead className="bg-primary-800/80 text-[10px] uppercase font-bold tracking-widest text-primary-400 border-b border-primary-600 font-mono">
                    <tr>
                      <th className="px-6 py-4">Media</th>
                      <th className="px-6 py-4">Title</th>
                      <th className="px-6 py-4">Type</th>
                      <th className="px-6 py-4">Platform</th>
                      <th className="px-6 py-4">Matches</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-primary-600">
                    {assets.map((asset) => (
                      <tr key={asset.id} className="hover:bg-primary-900/40 transition-colors group">
                         <td className="px-6 py-3">
                           <div className={`h-12 w-20 rounded ${asset.thumbnail} flex items-center justify-center border border-white/5 overflow-hidden`}>
                             {asset.type === "Video" ? <Video className="h-4 w-4 text-primary-400" /> : <ImageIcon className="h-4 w-4 text-primary-400" />}
                           </div>
                         </td>
                         <td className="px-6 py-3 font-medium text-primary-50">
                            <Link href={`/dashboard/assets/${asset.id}`}>
                               <span className="text-xs uppercase tracking-tight hover:text-accent-primary cursor-pointer transition-colors leading-tight line-clamp-1">{asset.title}</span>
                            </Link>
                         </td>
                         <td className="px-6 py-3 text-primary-400 font-mono text-[10px] uppercase">{asset.type}</td>
                         <td className="px-6 py-3">
                           <Badge variant="outline" className="border-primary-500 text-primary-300 text-[10px] font-mono">{asset.platform}</Badge>
                         </td>
                         <td className="px-6 py-3">
                           <span className={cn(
                             "text-[10px] font-bold font-mono",
                             asset.matches > 50 ? "text-accent-danger" : "text-primary-300"
                           )}>
                              {asset.matches}
                           </span>
                         </td>
                         <td className="px-6 py-3">
                           <div className="flex items-center gap-2">
                              <div className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                asset.status === "Critical" ? "bg-accent-danger shadow-[0_0_4px_var(--color-accent-danger)]" : 
                                asset.status === "Scanning" ? "bg-accent-tertiary animate-pulse" : "bg-accent-primary"
                              )} />
                              <span className="text-[10px] font-bold uppercase tracking-tighter text-primary-300">{asset.status}</span>
                           </div>
                         </td>
                         <td className="px-6 py-3 text-right">
                           <div className="flex items-center justify-end gap-1">
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-primary-400 hover:text-white">
                                 <ExternalLink className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-primary-400 hover:text-accent-danger"
                                onClick={() => removeAsset(asset.id)}
                              >
                                 <Trash2 className="h-4 w-4" />
                              </Button>
                           </div>
                         </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Pagination Mockup */}
      <motion.div variants={itemVariants} className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-primary-500 mt-4 px-2">
        <span>Showing {assets.length} of 1,284 assets</span>
        <div className="flex items-center gap-2">
           <Button variant="secondary" size="sm" className="h-7 text-[10px] font-bold" disabled>Previous</Button>
           <Button variant="secondary" size="sm" className="h-7 text-[10px] font-bold">Next</Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
