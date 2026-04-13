"use client";

import Link from "next/link";
import { Bell, Search, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAppContext } from "@/context/AppContext";

export function Header() {
  const { notifications } = useAppContext();

  return (
    <header className="flex h-16 items-center justify-between border-b border-primary-500 bg-primary-800/50 px-8 backdrop-blur-md sticky top-0 z-30">
      <div className="flex flex-1 items-center">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary-400" />
          <input
            type="text"
            placeholder="Search assets, scans, or alerts..."
            className="h-10 w-full rounded-lg border border-primary-500 bg-primary-700/50 pl-10 pr-4 text-sm text-primary-50 placeholder:text-primary-400 focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary transition-all font-mono"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {notifications > 0 && (
            <span className="absolute right-2 top-2 h-3 w-3 rounded-full bg-accent-danger border-2 border-primary-800 flex items-center justify-center text-[6px] font-bold text-white">
              {notifications}
            </span>
          )}
        </Button>
        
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
