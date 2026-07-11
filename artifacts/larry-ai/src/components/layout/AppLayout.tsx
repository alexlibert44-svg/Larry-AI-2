import React from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { CheckSquare, LayoutDashboard, Target, Activity, Brain, User, Settings, Sparkles } from "lucide-react";

import larryImg from "@/assets/larry.jpg";
import senseiImg from "@/assets/sensei.jpg";
import hassanImg from "@/assets/hassan.png";
import drNeoImg from "@/assets/dr-neo.png";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const isLarry = location === "/" || location === "/tasks" || location === "/habits";
  const isSensei = location.startsWith("/sensei");
  const isHassan = location.startsWith("/hassan");
  const isDrNeo = location.startsWith("/drneo");

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-card flex flex-col justify-between hidden md:flex shrink-0 relative z-10 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8 no-scrollbar">
          
          <div className="flex items-center gap-3 px-2 mb-8">
            <div className="h-10 w-10 rounded-xl overflow-hidden bg-primary/10 flex items-center justify-center shadow-sm">
              <img src={larryImg} alt="Larry" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg leading-tight">Larry AI</h1>
              <p className="text-xs text-muted-foreground font-medium">Your Time</p>
            </div>
          </div>

          <div className="space-y-6">
            <NavSection title="Larry's Command Center" active={isLarry} colorClass="text-larry">
              <NavItem href="/" icon={<LayoutDashboard size={18} />} label="Overview" active={location === "/"} activeColor="bg-larry/10 text-larry" />
              <NavItem href="/tasks" icon={<CheckSquare size={18} />} label="Tasks" active={location === "/tasks"} activeColor="bg-larry/10 text-larry" />
              <NavItem href="/habits" icon={<Target size={18} />} label="Habits" active={location === "/habits"} activeColor="bg-larry/10 text-larry" />
            </NavSection>

            <NavSection title="Sensei's Dojo" active={isSensei} colorClass="text-sensei" avatar={senseiImg}>
              <NavItem href="/sensei" icon={<Sparkles size={18} />} label="Learning Path" active={location === "/sensei"} activeColor="bg-sensei/10 text-sensei" />
            </NavSection>

            <NavSection title="Hassan's Gym" active={isHassan} colorClass="text-hassan" avatar={hassanImg}>
              <NavItem href="/hassan" icon={<Activity size={18} />} label="Health & Fitness" active={location === "/hassan"} activeColor="bg-hassan/10 text-hassan" />
            </NavSection>

            <NavSection title="Dr. Neo's Lab" active={isDrNeo} colorClass="text-drneo" avatar={drNeoImg}>
              <NavItem href="/drneo" icon={<Brain size={18} />} label="Focus & Behavior" active={location === "/drneo"} activeColor="bg-drneo/10 text-drneo" />
            </NavSection>
          </div>
        </div>
        
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-2 py-2 hover:bg-accent rounded-xl cursor-pointer transition-colors">
            <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground">
              <User size={16} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Profile</p>
            </div>
            <Settings size={16} className="text-muted-foreground" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-background">
        <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
          {children}
        </div>
      </main>
      
      {/* Mobile bottom nav could go here */}
    </div>
  );
}

function NavSection({ title, children, active, colorClass, avatar }: { title: string, children: React.ReactNode, active: boolean, colorClass: string, avatar?: string }) {
  return (
    <div className="space-y-1.5">
      <div className={cn("px-2 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2", active ? colorClass : "text-muted-foreground")}>
        {avatar && <img src={avatar} alt="" className="w-5 h-5 rounded-full object-cover border border-background shadow-sm" />}
        {!avatar && <div className="w-5 h-5 rounded-full bg-larry/20 flex items-center justify-center"><div className="w-2 h-2 rounded-full bg-larry" /></div>}
        {title}
      </div>
      {children}
    </div>
  )
}

function NavItem({ href, icon, label, active, activeColor }: { href: string, icon: React.ReactNode, label: string, active: boolean, activeColor: string }) {
  return (
    <Link href={href} className={cn(
      "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200",
      active ? activeColor : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
    )}>
      {icon}
      {label}
    </Link>
  )
}
