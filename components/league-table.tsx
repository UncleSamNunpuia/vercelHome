"use client";

import { leagueTable } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function LeagueTable() {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50 hover:bg-secondary/50">
              <TableHead className="w-12 text-center text-muted-foreground font-semibold">#</TableHead>
              <TableHead className="text-muted-foreground font-semibold">Team</TableHead>
              <TableHead className="w-12 text-center text-muted-foreground font-semibold hidden sm:table-cell">P</TableHead>
              <TableHead className="w-12 text-center text-muted-foreground font-semibold hidden md:table-cell">W</TableHead>
              <TableHead className="w-12 text-center text-muted-foreground font-semibold hidden md:table-cell">D</TableHead>
              <TableHead className="w-12 text-center text-muted-foreground font-semibold hidden md:table-cell">L</TableHead>
              <TableHead className="w-12 text-center text-muted-foreground font-semibold hidden lg:table-cell">GF</TableHead>
              <TableHead className="w-12 text-center text-muted-foreground font-semibold hidden lg:table-cell">GA</TableHead>
              <TableHead className="w-12 text-center text-muted-foreground font-semibold hidden sm:table-cell">GD</TableHead>
              <TableHead className="w-16 text-center text-muted-foreground font-semibold">Pts</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leagueTable.map((team, index) => (
              <TableRow 
                key={team.name} 
                className={`
                  transition-colors hover:bg-secondary/30
                  ${index < 3 ? "border-l-2 border-l-primary" : ""}
                  ${index >= leagueTable.length - 2 ? "border-l-2 border-l-destructive" : ""}
                `}
              >
                <TableCell className="text-center font-mono text-sm">
                  <span className={`
                    inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold
                    ${index === 0 ? "bg-primary text-primary-foreground" : ""}
                    ${index === 1 || index === 2 ? "bg-primary/20 text-primary" : ""}
                    ${index >= leagueTable.length - 2 ? "bg-destructive/20 text-destructive" : ""}
                  `}>
                    {team.position}
                  </span>
                </TableCell>
                <TableCell className="font-medium">{team.name}</TableCell>
                <TableCell className="text-center text-muted-foreground hidden sm:table-cell">{team.played}</TableCell>
                <TableCell className="text-center hidden md:table-cell">{team.won}</TableCell>
                <TableCell className="text-center hidden md:table-cell">{team.drawn}</TableCell>
                <TableCell className="text-center hidden md:table-cell">{team.lost}</TableCell>
                <TableCell className="text-center text-muted-foreground hidden lg:table-cell">{team.goalsFor}</TableCell>
                <TableCell className="text-center text-muted-foreground hidden lg:table-cell">{team.goalsAgainst}</TableCell>
                <TableCell className={`text-center font-medium hidden sm:table-cell ${team.goalDifference > 0 ? "text-primary" : team.goalDifference < 0 ? "text-destructive" : ""}`}>
                  {team.goalDifference > 0 ? `+${team.goalDifference}` : team.goalDifference}
                </TableCell>
                <TableCell className="text-center font-bold text-lg">{team.points}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-4 p-4 border-t border-border text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-primary"></span>
          <span>Champions League</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-destructive"></span>
          <span>Relegation Zone</span>
        </div>
      </div>
    </div>
  );
}
