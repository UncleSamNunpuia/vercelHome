"use client";

import { topScorers } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Target } from "lucide-react";

export function TopScorers() {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="p-4 border-b border-border flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Target className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-bold">Top Scorers</h2>
          <p className="text-sm text-muted-foreground">Leading goal scorers this season</p>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50 hover:bg-secondary/50">
              <TableHead className="w-12 text-center text-muted-foreground font-semibold">#</TableHead>
              <TableHead className="text-muted-foreground font-semibold">Player</TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden sm:table-cell">Team</TableHead>
              <TableHead className="w-20 text-center text-muted-foreground font-semibold">Goals</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {topScorers.map((player, index) => (
              <TableRow 
                key={player.name} 
                className="transition-colors hover:bg-secondary/30"
              >
                <TableCell className="text-center">
                  {index < 3 ? (
                    <span className={`
                      inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-bold
                      ${index === 0 ? "bg-chart-3 text-background" : ""}
                      ${index === 1 ? "bg-muted-foreground/40 text-foreground" : ""}
                      ${index === 2 ? "bg-chart-4/60 text-foreground" : ""}
                    `}>
                      {player.rank}
                    </span>
                  ) : (
                    <span className="text-muted-foreground">{player.rank}</span>
                  )}
                </TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">{player.name}</div>
                    <div className="text-xs text-muted-foreground sm:hidden">{player.team}</div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground hidden sm:table-cell">{player.team}</TableCell>
                <TableCell className="text-center">
                  <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-primary/10 text-primary font-bold">
                    {player.goals}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
