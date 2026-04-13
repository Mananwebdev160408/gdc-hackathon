"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Shield, 
  Upload, 
  Radar, 
  Gavel, 
  BarChart3, 
  Settings, 
  HelpCircle,
  Menu,
  ChevronLeft,
  Activity,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { label: 'Profile', icon: User, href: '/dashboard/profile' },
  { label: 'Assets', icon: Shield, href: '/dashboard/assets' },
  { label: 'Upload', icon: Upload, href: '/dashboard/upload' },
  { label: 'Monitor', icon: Radar, href: '/dashboard/monitor' },
  { label: 'Takedowns', icon: Gavel, href: '/dashboard/takedowns' },
  { label: 'Analytics', icon: BarChart3, href: '/dashboard/analytics' },
  { divider: true },
  { label: 'Settings', icon: Settings, href: '/dashboard/settings' },
  { label: 'Help', icon: HelpCircle, href: '/dashboard/help' },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const pathname = usePathname();

  return (
    <div 
      className={cn(
        "relative flex flex-col border-r border-primary-500 bg-primary-800 transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Brand */}
      <div className="flex h-16 items-center px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-primary glow-emerald">
            <Shield className="h-6 w-6 text-white" />
          </div>
          {!isCollapsed && (
            <span className="text-xl font-bold tracking-tight text-white font-display uppercase italic">
              DAP<span className="text-accent-primary">.Pro</span>
            </span>
          )}
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item, index) => {
          if ('divider' in item) {
            return <div key={`divider-${index}`} className="my-4 border-t border-primary-600" />;
          }

          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all group",
                isActive 
                  ? "bg-accent-primary/10 text-accent-primary" 
                  : "text-primary-400 hover:bg-primary-700 hover:text-primary-50"
              )}
            >
              <Icon className={cn(
                "h-5 w-5 transition-transform group-hover:scale-110",
                isActive ? "text-accent-primary" : "text-primary-400 group-hover:text-primary-50"
              )} />
              {!isCollapsed && <span>{item.label}</span>}
              {isActive && !isCollapsed && (
                <div className="ml-auto h-1.5 w-1.5 rounded-full bg-accent-primary shadow-[0_0_8px_var(--color-accent-primary)]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full border border-primary-500 bg-primary-800 text-primary-400 hover:text-white"
      >
        {isCollapsed ? <ChevronLeft className="h-4 w-4 rotate-180" /> : <ChevronLeft className="h-4 w-4" />}
      </button>

      {/* Footer / User Profile Summary */}
      {!isCollapsed && (
        <div className="border-t border-primary-600 p-4">
          <div className="flex items-center gap-3 rounded-lg bg-primary-700/50 p-2 border border-primary-500/50">
            <div className="h-8 w-8 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple font-bold">
              JD
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-semibold text-primary-50">John Doe</span>
              <span className="truncate text-[10px] text-primary-400">Premium Plan</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
