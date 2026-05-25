"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Trophy,
  Users,
  GitBranch,
  Layers,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Crown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tournament, TournamentType } from "@/lib/tournament-types";

const ITEMS_PER_PAGE = 5;

const typeConfig: Record<
  TournamentType,
  { icon: typeof Users; color: string; bgColor: string; label: string }
> = {
  league: {
    icon: Users,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    label: "League",
  },
  knockout: {
    icon: GitBranch,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
    label: "Knockout",
  },
  "league-knockout": {
    icon: Layers,
    color: "text-sky-400",
    bgColor: "bg-sky-400/10",
    label: "League + KO",
  },
};

interface TournamentListProps {
  tournaments: Tournament[];
  title: string;
  emptyMessage: string;
  showWinner?: boolean;
  showPagination?: boolean;
}

export function TournamentList({
  tournaments,
  title,
  emptyMessage,
  showWinner = false,
  showPagination = false,
}: TournamentListProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(tournaments.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const displayedTournaments = showPagination
    ? tournaments.slice(startIndex, startIndex + ITEMS_PER_PAGE)
    : tournaments;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Trophy className="w-5 h-5 text-primary" />
        {title}
        <span className="text-sm font-normal text-muted-foreground">
          ({tournaments.length})
        </span>
      </h3>

      {tournaments.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="py-8 text-center text-muted-foreground">
            {emptyMessage}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {displayedTournaments.map((tournament) => {
            const config = typeConfig[tournament.type];
            const Icon = config.icon;

            return (
              <Link
                key={tournament.id}
                href={`/tournament/${tournament.id}`}
                className="block"
              >
                <Card className="transition-all duration-200 hover:border-primary/30 hover:bg-muted/30">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div className={`p-2.5 rounded-lg ${config.bgColor}`}>
                        <Icon className={`w-5 h-5 ${config.color}`} />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-semibold truncate">
                            {tournament.name}
                          </h4>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${config.bgColor} ${config.color}`}
                          >
                            {config.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" />
                            {tournament.teamsCount} teams
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(tournament.startDate)}
                            {tournament.endDate &&
                              ` - ${formatDate(tournament.endDate)}`}
                          </span>
                        </div>
                      </div>

                      {/* Winner badge for completed tournaments */}
                      {showWinner && tournament.winner && (
                        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-400/10 border border-amber-400/20">
                          <Crown className="w-4 h-4 text-amber-400" />
                          <span className="text-sm font-medium text-amber-400">
                            {tournament.winner}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Mobile winner display */}
                    {showWinner && tournament.winner && (
                      <div className="sm:hidden mt-3 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-400/10 border border-amber-400/20 w-fit">
                        <Crown className="w-4 h-4 text-amber-400" />
                        <span className="text-sm font-medium text-amber-400">
                          Winner: {tournament.winner}
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {showPagination && totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
