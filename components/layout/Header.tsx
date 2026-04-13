"use client";

import Link from "next/link";
import { Bell, Search, User, ShieldAlert, CheckCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAppContext } from "@/context/AppContext";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/DropdownMenu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

export function Header() {
  const { notifications, detections, clearNotifications } = useAppContext();

  return (
    <header className="flex h-16 items-center justify-between border-b border-primary-500/30 bg-background/50 px-8 backdrop-blur-md sticky top-0 z-30">
      <div className="flex flex-1 items-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary-400" />
          <input
            type="text"
            placeholder="Search assets, scans, or alerts..."
            className="h-10 w-full rounded-lg border border-primary-500/30 bg-primary-800/20 pl-10 pr-4 text-sm text-foreground placeholder:text-primary-400 focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary transition-all font-mono"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <DropdownMenu onOpenChange={(open) => open && notifications > 0 && clearNotifications()}>

          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative group hover:bg-primary-700/50 transition-colors">
              <Bell className="h-5 w-5 group-hover:text-accent-primary transition-colors" />
              {notifications > 0 && (
                <span className="absolute right-2 top-2 h-3 w-3 rounded-full bg-accent-danger border-2 border-primary-800 flex items-center justify-center text-[6px] font-bold text-white shadow-lg shadow-accent-danger/20">
                  {notifications}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-80 bg-primary-800/95 border-primary-600 backdrop-blur-xl shadow-2xl mr-4" align="end">
            <DropdownMenuLabel className="flex items-center justify-between px-4 py-3 border-b border-primary-600/50">
              <span className="text-white">Security Alerts</span>
              <span className="text-[10px] font-mono text-primary-400 bg-primary-900 px-1.5 py-0.5 rounded border border-primary-700">LIVE SENSORS</span>
            </DropdownMenuLabel>
            <div className="max-h-[350px] overflow-y-auto">
              {detections.length === 0 ? (
                <div className="px-4 py-8 text-center text-primary-500 text-xs italic">
                  No critical alerts detected
                </div>
              ) : (
                detections.map((d) => (
                  <DropdownMenuItem key={d.id} className="p-4 focus:bg-primary-700/50 border-b border-primary-600/30 last:border-0 cursor-pointer group">
                    <div className="flex gap-3 w-full">
                      <div className={cn(
                        "h-8 w-8 rounded-lg flex items-center justify-center shrink-0 border",
                        d.status === 'Critical' ? "bg-accent-danger/10 border-accent-danger/20 text-accent-danger" : 
                        d.status === 'Warning' ? "bg-accent-tertiary/10 border-accent-tertiary/20 text-accent-tertiary" : 
                        "bg-accent-primary/10 border-accent-primary/20 text-accent-primary"
                      )}>
                        {d.status === 'Critical' ? <ShieldAlert className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary-400">{d.platform}</span>
                          <span className="text-[9px] font-mono text-primary-500">{d.timestamp}</span>
                        </div>
                        <p className="text-xs font-bold text-primary-50 group-hover:text-accent-primary transition-colors truncate max-w-[180px]">{d.assetTitle}</p>
                        <div className="flex items-center justify-between">
                           <span className="text-[10px] text-primary-400 font-medium italic">Confidence: {d.similarity}%</span>
                           <ExternalLink className="h-3 w-3 text-primary-600 group-hover:text-white transition-colors" />
                        </div>
                      </div>
                    </div>
                  </DropdownMenuItem>
                ))
              )}
            </div>
            <DropdownMenuSeparator className="bg-primary-600/50" />
            <DropdownMenuItem className="p-3 justify-center text-[10px] font-black uppercase tracking-widest text-accent-primary hover:bg-primary-700 focus:bg-primary-700 cursor-pointer">
              View All Monitoring Logs
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <div className="h-8 w-px bg-primary-600 mx-2" />
        
        <Link href="/dashboard/profile" className="flex items-center gap-3 group px-2 py-1.5 rounded-lg hover:bg-primary-700/50 transition-colors">
          <div className="text-right flex flex-col">
            <span className="text-sm font-semibold text-primary-50 leading-none group-hover:text-accent-primary transition-colors">John Doe</span>
            <span className="text-[10px] text-accent-primary font-medium tracking-wide uppercase">Administrator</span>
          </div>
          <div className="h-10 w-10 rounded-full border-2 border-primary-500 overflow-hidden bg-primary-900 flex items-center justify-center group-hover:border-accent-primary transition-colors">
            <User className="h-6 w-6 text-primary-300" />
          </div>
        </Link>
      </div>
    </header>
  );
}
