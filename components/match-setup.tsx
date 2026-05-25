"use client";

import { useState } from "react";
import { Play, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Fixture } from "@/lib/tournament-types";

interface MatchSetupProps {
  fixture: Fixture;
  currentMatchIndex: number;
  totalMatches: number;
  onStartMatch: (duration: number) => void;
}

export function MatchSetup({ fixture, currentMatchIndex, totalMatches, onStartMatch }: MatchSetupProps) {
  const [duration, setDuration] = useState<string>("10");

  const handleStartMatch = () => {
    const mins = parseInt(duration) || 10;
    onStartMatch(mins);
  };

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader className="text-center">
        <Badge variant="outline" className="w-fit mx-auto mb-2">
          Match {currentMatchIndex + 1} of {totalMatches}
        </Badge>
        <CardTitle className="text-2xl">Match Setup</CardTitle>
        <CardDescription>Configure match settings before starting</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Teams Display */}
        <div className="flex items-center justify-center gap-6 py-6 px-4 rounded-lg bg-muted/50">
          <div className="flex flex-col items-center gap-2">
            <div
              className="w-16 h-16 rounded-full border-4 border-border"
              style={{ backgroundColor: fixture.homeTeam.color }}
            />
            <span className="font-bold text-lg text-center">{fixture.homeTeam.name}</span>
            <span className="text-sm text-muted-foreground">Home</span>
          </div>

          <div className="text-3xl font-bold text-muted-foreground">VS</div>

          <div className="flex flex-col items-center gap-2">
            <div
              className="w-16 h-16 rounded-full border-4 border-border"
              style={{ backgroundColor: fixture.awayTeam.color }}
            />
            <span className="font-bold text-lg text-center">{fixture.awayTeam.name}</span>
            <span className="text-sm text-muted-foreground">Away</span>
          </div>
        </div>

        {/* Duration Input */}
        <div className="space-y-3">
          <Label htmlFor="duration" className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Match Duration (minutes)
          </Label>
          <Input
            id="duration"
            type="number"
            min="1"
            max="120"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="Enter match duration"
            className="text-center text-lg font-mono"
          />
          <p className="text-xs text-muted-foreground text-center">
            Recommended: 5-15 minutes for quick matches
          </p>
        </div>

        {/* Start Button */}
        <Button 
          onClick={handleStartMatch} 
          className="w-full gap-2 h-12 text-lg bg-emerald-600 hover:bg-emerald-700"
          disabled={!duration || parseInt(duration) < 1}
        >
          <Play className="w-5 h-5" />
          Start Match
        </Button>
      </CardContent>
    </Card>
  );
}
