"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Plus, Trash2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Team, Player, createEmptyPlayer, createEmptyTeam, PlayerPosition } from "@/lib/tournament-types";

interface TeamSetupFormProps {
  tournamentId: string;
  numberOfTeams: number;
  tournamentType: "league" | "knockout" | "league-knockout";
  onBack: () => void;
  onSubmit: (teams: Team[]) => void;
}

const teamColors = [
  { name: "Red", value: "#ef4444" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Green", value: "#22c55e" },
  { name: "Yellow", value: "#eab308" },
  { name: "Purple", value: "#a855f7" },
  { name: "Orange", value: "#f97316" },
  { name: "Pink", value: "#ec4899" },
  { name: "Cyan", value: "#06b6d4" },
  { name: "White", value: "#ffffff" },
  { name: "Black", value: "#171717" },
];

export function TeamSetupForm({
  tournamentId,
  numberOfTeams,
  tournamentType,
  onBack,
  onSubmit,
}: TeamSetupFormProps) {
  const [teams, setTeams] = useState<Team[]>(() =>
    Array.from({ length: numberOfTeams }, createEmptyTeam)
  );
  const [activeTeam, setActiveTeam] = useState("0");

  const updateTeam = (teamIndex: number, updates: Partial<Team>) => {
    setTeams((prev) =>
      prev.map((team, i) => (i === teamIndex ? { ...team, ...updates } : team))
    );
  };

  const updatePlayer = (
    teamIndex: number,
    playerIndex: number,
    updates: Partial<Player>
  ) => {
    setTeams((prev) =>
      prev.map((team, i) =>
        i === teamIndex
          ? {
              ...team,
              players: team.players.map((player, j) =>
                j === playerIndex ? { ...player, ...updates } : player
              ),
            }
          : team
      )
    );
  };

  const addPlayer = (teamIndex: number) => {
    setTeams((prev) =>
      prev.map((team, i) =>
        i === teamIndex
          ? { ...team, players: [...team.players, createEmptyPlayer()] }
          : team
      )
    );
  };

  const removePlayer = (teamIndex: number, playerIndex: number) => {
    setTeams((prev) =>
      prev.map((team, i) =>
        i === teamIndex
          ? {
              ...team,
              players: team.players.filter((_, j) => j !== playerIndex),
            }
          : team
      )
    );
  };

  const handleSubmit = () => {
    const validTeams = teams.map((team) => ({
      ...team,
      managerName: team.managerName.trim() || "Coach",
      players: team.players.filter((p) => p.name.trim() !== ""),
    }));
    onSubmit(validTeams);
  };

  const isValid = teams.every(
    (team) =>
      team.name.trim() !== "" &&
      team.players.filter((p) => p.name.trim() !== "").length >= 1
  );

  const currentTeamIndex = parseInt(activeTeam);
  const currentTeam = teams[currentTeamIndex];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Team Setup</CardTitle>
              <CardDescription>
                {tournamentId} - {numberOfTeams} teams
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTeam} onValueChange={setActiveTeam}>
            <ScrollArea className="w-full">
              <TabsList className="inline-flex w-max mb-6">
                {teams.map((team, index) => (
                  <TabsTrigger
                    key={team.id}
                    value={index.toString()}
                    className="flex items-center gap-2"
                  >
                    <div
                      className="w-3 h-3 rounded-full border border-border"
                      style={{ backgroundColor: team.color }}
                    />
                    <span className="max-w-24 truncate">
                      {team.name || `Team ${index + 1}`}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </ScrollArea>

            {teams.map((team, teamIndex) => (
              <TabsContent key={team.id} value={teamIndex.toString()}>
                <div className="space-y-6">
                  {/* Team Info */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor={`team-name-${teamIndex}`}>Team Name</Label>
                      <Input
                        id={`team-name-${teamIndex}`}
                        placeholder="e.g., FC United"
                        value={team.name}
                        onChange={(e) =>
                          updateTeam(teamIndex, { name: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`team-color-${teamIndex}`}>Team Color</Label>
                      <Select
                        value={team.color}
                        onValueChange={(value) =>
                          updateTeam(teamIndex, { color: value })
                        }
                      >
                        <SelectTrigger id={`team-color-${teamIndex}`}>
                          <SelectValue>
                            <div className="flex items-center gap-2">
                              <div
                                className="w-4 h-4 rounded border border-border"
                                style={{ backgroundColor: team.color }}
                              />
                              {teamColors.find((c) => c.value === team.color)?.name ||
                                "Custom"}
                            </div>
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {teamColors.map((color) => (
                            <SelectItem key={color.value} value={color.value}>
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-4 h-4 rounded border border-border"
                                  style={{ backgroundColor: color.value }}
                                />
                                {color.name}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`manager-${teamIndex}`}>Manager Name</Label>
                      <Input
                        id={`manager-${teamIndex}`}
                        placeholder="Coach"
                        value={team.managerName}
                        onChange={(e) =>
                          updateTeam(teamIndex, { managerName: e.target.value })
                        }
                      />
                      <p className="text-xs text-muted-foreground">
                        Default: Coach
                      </p>
                    </div>
                  </div>

                  {/* Players */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <Label>Players ({team.players.length})</Label>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => addPlayer(teamIndex)}
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Add Player
                      </Button>
                    </div>

                    <div className="border rounded-lg overflow-hidden">
                      <div className="grid grid-cols-[1fr_80px_100px_40px] gap-2 p-3 bg-muted/50 text-sm font-medium">
                        <span>Player Name</span>
                        <span>Jersey #</span>
                        <span>Position</span>
                        <span></span>
                      </div>
                      <ScrollArea className="max-h-80">
                        <div className="divide-y">
                          {team.players.map((player, playerIndex) => (
                            <div
                              key={player.id}
                              className="grid grid-cols-[1fr_80px_100px_40px] gap-2 p-2 items-center"
                            >
                              <Input
                                placeholder={`Player ${playerIndex + 1}`}
                                value={player.name}
                                onChange={(e) =>
                                  updatePlayer(teamIndex, playerIndex, {
                                    name: e.target.value,
                                  })
                                }
                                className="h-9"
                              />
                              <Input
                                placeholder=""
                                value={player.jerseyNumber}
                                onChange={(e) =>
                                  updatePlayer(teamIndex, playerIndex, {
                                    jerseyNumber: e.target.value,
                                  })
                                }
                                className="h-9"
                              />
                              <Select
                                value={player.position}
                                onValueChange={(value: PlayerPosition) =>
                                  updatePlayer(teamIndex, playerIndex, {
                                    position: value,
                                  })
                                }
                              >
                                <SelectTrigger className="h-9">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="GK">GK</SelectItem>
                                  <SelectItem value="Outfield">Outfield</SelectItem>
                                </SelectContent>
                              </Select>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-9 w-9 text-muted-foreground hover:text-destructive"
                                onClick={() => removePlayer(teamIndex, playerIndex)}
                                disabled={team.players.length <= 1}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <p className="text-sm text-muted-foreground">
                      Team {teamIndex + 1} of {numberOfTeams}
                    </p>
                    <div className="flex gap-2">
                      {teamIndex > 0 && (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setActiveTeam((teamIndex - 1).toString())}
                        >
                          <ArrowLeft className="w-4 h-4 mr-2" />
                          Previous Team
                        </Button>
                      )}
                      {teamIndex < numberOfTeams - 1 ? (
                        <Button
                          type="button"
                          onClick={() => setActiveTeam((teamIndex + 1).toString())}
                          disabled={!team.name.trim()}
                        >
                          Next Team
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          onClick={handleSubmit}
                          disabled={!isValid}
                          className="bg-emerald-600 hover:bg-emerald-700"
                        >
                          Create Tournament
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
