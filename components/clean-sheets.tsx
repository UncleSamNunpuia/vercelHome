"use client";

import { cleanSheets } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Shield } from "lucide-react";

export function CleanSheets() {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="p-4 border-b border-border flex items-center gap-3">
        <div className="p-2 rounded-lg bg-chart-2/10">
          <Shield className="w-5 h-5 text-chart-2" />
        </div>
        <div>
          <h2 className="text-lg font-bold">Clean Sheets</h2>
          <p className="text-sm text-muted-foreground">Top goalkeepers this season</p>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50 hover:bg-secondary/50">
              <TableHead className="w-12 text-center text-muted-foreground font-semibold">#</TableHead>
              <TableHead className="text-muted-foreground font-semibold">Goalkeeper</TableHead>
              <TableHead className="text-muted-foreground font-semibold hidden sm:table-cell">Team</TableHead>
              <TableHead className="w-24 text-center text-muted-foreground font-semibold">Clean Sheets</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cleanSheets.map((player, index) => (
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
                  <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-chart-2/10 text-chart-2 font-bold">
                    {player.cleanSheets}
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
