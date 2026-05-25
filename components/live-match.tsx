"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, Plus, Flag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Fixture, Goal, Team, Player } from "@/lib/tournament-types";

interface LiveMatchProps {
  fixture: Fixture;
  onMatchComplete: (updatedFixture: Fixture) => void;
}

export function LiveMatch({ fixture, onMatchComplete }: LiveMatchProps) {
  const [timeRemaining, setTimeRemaining] = useState(fixture.duration * 60); // Convert to seconds
  const [isRunning, setIsRunning] = useState(false);
  const [homeScore, setHomeScore] = useState(fixture.homeScore);
  const [awayScore, setAwayScore] = useState(fixture.awayScore);
  const [goals, setGoals] = useState<Goal[]>(fixture.goals);
  const [isGoalDialogOpen, setIsGoalDialogOpen] = useState(false);
  const [scoringTeam, setScoringTeam] = useState<"home" | "away" | null>(null);
  const [selectedScorer, setSelectedScorer] = useState<string>("");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentMinute = Math.ceil((fixture.duration * 60 - timeRemaining) / 60);

  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeRemaining]);

  const toggleTimer = () => {
    setIsRunning((prev) => !prev);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const openGoalDialog = (team: "home" | "away") => {
    setScoringTeam(team);
    setSelectedScorer("");
    setIsGoalDialogOpen(true);
  };

  const handleAddGoal = () => {
    if (!scoringTeam || !selectedScorer) return;

    const team = scoringTeam === "home" ? fixture.homeTeam : fixture.awayTeam;
    const player = team.players.find((p) => p.id === selectedScorer);

    if (!player) return;

    const newGoal: Goal = {
      id: crypto.randomUUID(),
      scorerId: player.id,
      scorerName: player.name,
      teamId: team.id,
      minute: currentMinute || 1,
    };

    setGoals((prev) => [...prev, newGoal]);

    if (scoringTeam === "home") {
      setHomeScore((prev) => prev + 1);
    } else {
      setAwayScore((prev) => prev + 1);
    }

    setIsGoalDialogOpen(false);
    setScoringTeam(null);
    setSelectedScorer("");
  };

  const handleEndMatch = () => {
    const updatedFixture: Fixture = {
      ...fixture,
      homeScore,
      awayScore,
      goals,
      status: "completed",
    };
    onMatchComplete(updatedFixture);
  };

  const isMatchOver = timeRemaining === 0;

  const getScoringTeamPlayers = (): Player[] => {
    if (scoringTeam === "home") return fixture.homeTeam.players;
    if (scoringTeam === "away") return fixture.awayTeam.players;
    return [];
  };

  const getTeamGoals = (teamId: string) => {
    return goals.filter((g) => g.teamId === teamId);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Timer Card */}
      <Card className="border-2">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <Badge variant={isRunning ? "default" : "secondary"} className="text-sm">
              {isMatchOver ? "Full Time" : isRunning ? "Match In Progress" : "Paused"}
            </Badge>

            <div className="text-7xl font-mono font-bold tracking-wider">
              {formatTime(timeRemaining)}
            </div>

            <div className="text-sm text-muted-foreground">
              {isMatchOver ? "Match Ended" : `${currentMinute}' minute`}
            </div>

            {!isMatchOver && (
              <Button
                onClick={toggleTimer}
                size="lg"
                variant={isRunning ? "outline" : "default"}
                className="gap-2 min-w-32"
              >
                {isRunning ? (
                  <>
                    <Pause className="w-5 h-5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Resume
                  </>
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Scoreboard */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            {/* Home Team */}
            <div className="flex-1 text-center space-y-3">
              <div
                className="w-20 h-20 rounded-full mx-auto border-4 border-border"
                style={{ backgroundColor: fixture.homeTeam.color }}
              />
              <h3 className="font-bold text-xl">{fixture.homeTeam.name}</h3>
              <Button
                variant="outline"
                size="sm"
                className="gap-1"
                onClick={() => openGoalDialog("home")}
                disabled={isMatchOver}
              >
                <Plus className="w-4 h-4" />
                Add Goal
              </Button>
            </div>

            {/* Score */}
            <div className="px-8">
              <div className="text-6xl font-bold font-mono tracking-wider">
                {homeScore} - {awayScore}
              </div>
            </div>

            {/* Away Team */}
            <div className="flex-1 text-center space-y-3">
              <div
                className="w-20 h-20 rounded-full mx-auto border-4 border-border"
                style={{ backgroundColor: fixture.awayTeam.color }}
              />
              <h3 className="font-bold text-xl">{fixture.awayTeam.name}</h3>
              <Button
                variant="outline"
                size="sm"
                className="gap-1"
                onClick={() => openGoalDialog("away")}
                disabled={isMatchOver}
              >
                <Plus className="w-4 h-4" />
                Add Goal
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goal Scorers */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Home Team Goals */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: fixture.homeTeam.color }}
              />
              {fixture.homeTeam.name} Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            {getTeamGoals(fixture.homeTeam.id).length === 0 ? (
              <p className="text-sm text-muted-foreground">No goals yet</p>
            ) : (
              <ul className="space-y-2">
                {getTeamGoals(fixture.homeTeam.id).map((goal) => (
                  <li key={goal.id} className="flex items-center gap-2 text-sm">
                    <Badge variant="outline" className="font-mono">
                      {goal.minute}&apos;
                    </Badge>
                    <User className="w-3 h-3 text-muted-foreground" />
                    <span>{goal.scorerName}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Away Team Goals */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: fixture.awayTeam.color }}
              />
              {fixture.awayTeam.name} Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            {getTeamGoals(fixture.awayTeam.id).length === 0 ? (
              <p className="text-sm text-muted-foreground">No goals yet</p>
            ) : (
              <ul className="space-y-2">
                {getTeamGoals(fixture.awayTeam.id).map((goal) => (
                  <li key={goal.id} className="flex items-center gap-2 text-sm">
                    <Badge variant="outline" className="font-mono">
                      {goal.minute}&apos;
                    </Badge>
                    <User className="w-3 h-3 text-muted-foreground" />
                    <span>{goal.scorerName}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      {/* End Match Button */}
      {isMatchOver && (
        <div className="flex justify-center">
          <Button onClick={handleEndMatch} size="lg" className="gap-2 bg-emerald-600 hover:bg-emerald-700">
            <Flag className="w-5 h-5" />
            Complete Match & Continue
          </Button>
        </div>
      )}

      {/* Goal Dialog */}
      <Dialog open={isGoalDialogOpen} onOpenChange={setIsGoalDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Goal</DialogTitle>
            <DialogDescription>
              Select the goal scorer for{" "}
              {scoringTeam === "home" ? fixture.homeTeam.name : fixture.awayTeam.name}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Goal Scorer</Label>
              <Select value={selectedScorer} onValueChange={setSelectedScorer}>
                <SelectTrigger>
                  <SelectValue placeholder="Select player" />
                </SelectTrigger>
                <SelectContent>
                  <ScrollArea className="max-h-60">
                    {getScoringTeamPlayers()
                      .filter((p) => p.name.trim() !== "")
                      .map((player) => (
                        <SelectItem key={player.id} value={player.id}>
                          <div className="flex items-center gap-2">
                            {player.jerseyNumber && (
                              <Badge variant="outline" className="font-mono text-xs">
                                #{player.jerseyNumber}
                              </Badge>
                            )}
                            <span>{player.name}</span>
                            <span className="text-muted-foreground text-xs">
                              ({player.position})
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                  </ScrollArea>
                </SelectContent>
              </Select>
            </div>

            <div className="text-sm text-muted-foreground">
              Goal will be recorded at minute {currentMinute || 1}
            </div>

            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setIsGoalDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddGoal} disabled={!selectedScorer}>
                Add Goal
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
