"use client";

import { leagueTable, topScorers, cleanSheets } from "@/lib/data";
import { Trophy, Target, Shield, Users } from "lucide-react";

export function StatsCards() {
  const totalGoals = leagueTable.reduce((sum, team) => sum + team.goalsFor, 0);
  const totalMatches = leagueTable.reduce((sum, team) => sum + team.played, 0) / 2;
  const topScorer = topScorers[0];
  const topKeeper = cleanSheets[0];
  const leader = leagueTable[0];

  const stats = [
    {
      label: "League Leader",
      value: leader.name,
      subValue: `${leader.points} points`,
      icon: Trophy,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Top Scorer",
      value: topScorer.name,
      subValue: `${topScorer.goals} goals`,
      icon: Target,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      label: "Most Clean Sheets",
      value: topKeeper.name,
      subValue: `${topKeeper.cleanSheets} clean sheets`,
      icon: Shield,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      label: "Total Goals",
      value: totalGoals.toString(),
      subValue: `in ${totalMatches} matches`,
      icon: Users,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/30"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </span>
              <div className={`p-1.5 rounded-md ${stat.bgColor}`}>
                <Icon className={`w-4 h-4 ${stat.color}`} />
              </div>
            </div>
            <div className="text-lg font-bold truncate">{stat.value}</div>
            <div className={`text-sm ${stat.color}`}>{stat.subValue}</div>
          </div>
        );
      })}
    </div>
  );
}
