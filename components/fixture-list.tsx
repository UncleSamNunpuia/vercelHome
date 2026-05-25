"use client";

import { useState } from "react";
import { ArrowUp, ArrowDown, Play, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Fixture } from "@/lib/tournament-types";

interface FixtureListProps {
  fixtures: Fixture[];
  onReorder: (fixtures: Fixture[]) => void;
  onStartTournament: () => void;
}

export function FixtureList({ fixtures, onReorder, onStartTournament }: FixtureListProps) {
  const [localFixtures, setLocalFixtures] = useState(fixtures);

  const moveFixture = (index: number, direction: "up" | "down") => {
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= localFixtures.length) return;

    const newFixtures = [...localFixtures];
    const temp = newFixtures[index];
    newFixtures[index] = newFixtures[newIndex];
    newFixtures[newIndex] = temp;

    // Update match numbers
    const reorderedFixtures = newFixtures.map((fixture, i) => ({
      ...fixture,
      matchNumber: i + 1,
    }));

    setLocalFixtures(reorderedFixtures);
    onReorder(reorderedFixtures);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Match Fixtures</CardTitle>
          <CardDescription>
            {localFixtures.length} matches generated. Drag or use arrows to reorder the match schedule.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {localFixtures.map((fixture, index) => (
              <div
                key={fixture.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-1 text-muted-foreground">
                  <GripVertical className="w-4 h-4" />
                  <span className="w-8 text-center font-mono text-sm">
                    #{fixture.matchNumber}
                  </span>
                </div>

                <div className="flex-1 flex items-center justify-center gap-4">
                  <div className="flex items-center gap-2 flex-1 justify-end">
                    <span className="font-medium text-right">{fixture.homeTeam.name}</span>
                    <div
                      className="w-4 h-4 rounded-full border border-border shrink-0"
                      style={{ backgroundColor: fixture.homeTeam.color }}
                    />
                  </div>
                  
                  <Badge variant="outline" className="px-3 shrink-0">
                    VS
                  </Badge>
                  
                  <div className="flex items-center gap-2 flex-1">
                    <div
                      className="w-4 h-4 rounded-full border border-border shrink-0"
                      style={{ backgroundColor: fixture.awayTeam.color }}
                    />
                    <span className="font-medium">{fixture.awayTeam.name}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => moveFixture(index, "up")}
                    disabled={index === 0}
                  >
                    <ArrowUp className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => moveFixture(index, "down")}
                    disabled={index === localFixtures.length - 1}
                  >
                    <ArrowDown className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t flex justify-end">
            <Button onClick={onStartTournament} className="gap-2 bg-emerald-600 hover:bg-emerald-700">
              <Play className="w-4 h-4" />
              Start Tournament
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
