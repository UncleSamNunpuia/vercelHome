"use client";

import { Button } from "@/components/ui/button";
import { Trophy, Target, Shield } from "lucide-react";

interface NavigationProps {
  activeTab: "standings" | "scorers" | "cleansheets";
  onTabChange: (tab: "standings" | "scorers" | "cleansheets") => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: "standings" as const, label: "Standings", icon: Trophy },
    { id: "scorers" as const, label: "Top Scorers", icon: Target },
    { id: "cleansheets" as const, label: "Clean Sheets", icon: Shield },
  ];

  return (
    <nav className="flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <Button
            key={tab.id}
            variant={isActive ? "default" : "secondary"}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex items-center gap-2 transition-all
              ${isActive ? "shadow-lg shadow-primary/20" : "hover:bg-secondary/80"}
            `}
          >
            <Icon className="w-4 h-4" />
            <span className="hidden sm:inline">{tab.label}</span>
          </Button>
        );
      })}
    </nav>
  );
}
