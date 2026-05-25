"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface TournamentFormProps {
  tournamentType: "league" | "knockout" | "league-knockout";
  onSubmit: (data: { tournamentId: string; numberOfTeams: number }) => void;
}

export function TournamentForm({ tournamentType, onSubmit }: TournamentFormProps) {
  const [tournamentId, setTournamentId] = useState("");
  const [numberOfTeams, setNumberOfTeams] = useState<string>("");

  const typeLabels = {
    league: "League",
    knockout: "Knockout",
    "league-knockout": "League + Knockout",
  };

  const teamOptions = tournamentType === "knockout" 
    ? [4, 8, 16] 
    : Array.from({ length: 14 }, (_, i) => i + 3); // 3 to 16

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tournamentId.trim() && numberOfTeams) {
      onSubmit({
        tournamentId: tournamentId.trim(),
        numberOfTeams: parseInt(numberOfTeams),
      });
    }
  };

  const isValid = tournamentId.trim() !== "" && numberOfTeams !== "";

  return (
    <Card className="max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>Tournament Details</CardTitle>
        <CardDescription>
          Set up your {typeLabels[tournamentType]} tournament
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="tournamentId">Tournament ID / Name</Label>
            <Input
              id="tournamentId"
              placeholder="e.g., Summer Cup 2024"
              value={tournamentId}
              onChange={(e) => setTournamentId(e.target.value)}
              required
            />
            <p className="text-xs text-muted-foreground">
              A unique identifier for your tournament
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="numberOfTeams">Number of Teams</Label>
            <Select value={numberOfTeams} onValueChange={setNumberOfTeams}>
              <SelectTrigger id="numberOfTeams">
                <SelectValue placeholder="Select number of teams" />
              </SelectTrigger>
              <SelectContent>
                {teamOptions.map((num) => (
                  <SelectItem key={num} value={num.toString()}>
                    {num} teams
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {tournamentType === "knockout" && (
              <p className="text-xs text-muted-foreground">
                Knockout tournaments require power of 2 teams
              </p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={!isValid}>
            Continue to Team Setup
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
