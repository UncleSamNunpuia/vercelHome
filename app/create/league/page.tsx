"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Users, CheckCircle2, Calendar, Play, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TournamentForm } from "@/components/tournament-form";
import { TeamSetupForm } from "@/components/team-setup-form";
import { FixtureList } from "@/components/fixture-list";
import { MatchSetup } from "@/components/match-setup";
import { LiveMatch } from "@/components/live-match";
import { Team, Fixture, generateLeagueFixtures } from "@/lib/tournament-types";

type Step = "details" | "teams" | "fixtures" | "match-setup" | "live-match" | "complete";

export default function CreateLeaguePage() {
  const [step, setStep] = useState<Step>("details");
  const [tournamentId, setTournamentId] = useState("");
  const [numberOfTeams, setNumberOfTeams] = useState(0);
  const [teams, setTeams] = useState<Team[]>([]);
  const [fixtures, setFixtures] = useState<Fixture[]>([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);

  const handleDetailsSubmit = (data: { tournamentId: string; numberOfTeams: number }) => {
    setTournamentId(data.tournamentId);
    setNumberOfTeams(data.numberOfTeams);
    setStep("teams");
  };

  const handleTeamsSubmit = (submittedTeams: Team[]) => {
    setTeams(submittedTeams);
    // Generate fixtures for round-robin (each team plays every other team once)
    const generatedFixtures = generateLeagueFixtures(submittedTeams);
    setFixtures(generatedFixtures);
    setStep("fixtures");
  };

  const handleFixturesReorder = (reorderedFixtures: Fixture[]) => {
    setFixtures(reorderedFixtures);
  };

  const handleStartTournament = () => {
    setCurrentMatchIndex(0);
    setStep("match-setup");
  };

  const handleStartMatch = (duration: number) => {
    setFixtures((prev) =>
      prev.map((f, i) =>
        i === currentMatchIndex
          ? { ...f, duration, status: "in-progress" as const }
          : f
      )
    );
    setStep("live-match");
  };

  const handleMatchComplete = (updatedFixture: Fixture) => {
    setFixtures((prev) =>
      prev.map((f, i) => (i === currentMatchIndex ? updatedFixture : f))
    );

    // Check if there are more matches
    if (currentMatchIndex < fixtures.length - 1) {
      setCurrentMatchIndex((prev) => prev + 1);
      setStep("match-setup");
    } else {
      setStep("complete");
    }
  };

  const currentFixture = fixtures[currentMatchIndex];

  const getStepNumber = (s: Step): number => {
    switch (s) {
      case "details":
        return 1;
      case "teams":
        return 2;
      case "fixtures":
        return 3;
      case "match-setup":
      case "live-match":
        return 4;
      case "complete":
        return 5;
      default:
        return 1;
    }
  };

  const currentStepNumber = getStepNumber(step);

  const steps = [
    { num: 1, label: "Details" },
    { num: 2, label: "Teams" },
    { num: 3, label: "Fixtures" },
    { num: 4, label: "Matches" },
    { num: 5, label: "Complete" },
  ];

  // Calculate tournament stats for completion
  const calculateStats = () => {
    const teamStats: Record<string, { played: number; won: number; drawn: number; lost: number; gf: number; ga: number; points: number }> = {};

    teams.forEach((team) => {
      teamStats[team.id] = { played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, points: 0 };
    });

    fixtures.forEach((fixture) => {
      if (fixture.status === "completed") {
        const homeId = fixture.homeTeam.id;
        const awayId = fixture.awayTeam.id;

        teamStats[homeId].played++;
        teamStats[awayId].played++;
        teamStats[homeId].gf += fixture.homeScore;
        teamStats[homeId].ga += fixture.awayScore;
        teamStats[awayId].gf += fixture.awayScore;
        teamStats[awayId].ga += fixture.homeScore;

        if (fixture.homeScore > fixture.awayScore) {
          teamStats[homeId].won++;
          teamStats[homeId].points += 3;
          teamStats[awayId].lost++;
        } else if (fixture.homeScore < fixture.awayScore) {
          teamStats[awayId].won++;
          teamStats[awayId].points += 3;
          teamStats[homeId].lost++;
        } else {
          teamStats[homeId].drawn++;
          teamStats[awayId].drawn++;
          teamStats[homeId].points++;
          teamStats[awayId].points++;
        }
      }
    });

    return teamStats;
  };

  const getWinner = () => {
    const stats = calculateStats();
    let winner = teams[0];
    let maxPoints = 0;

    teams.forEach((team) => {
      if (stats[team.id].points > maxPoints) {
        maxPoints = stats[team.id].points;
        winner = team;
      }
    });

    return winner;
  };

  const getTotalGoals = () => {
    return fixtures.reduce((acc, f) => acc + f.homeScore + f.awayScore, 0);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/">
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </Button>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-400/10 border border-emerald-400/20">
                {step === "live-match" ? (
                  <Play className="w-5 h-5 text-emerald-400" />
                ) : step === "fixtures" ? (
                  <Calendar className="w-5 h-5 text-emerald-400" />
                ) : (
                  <Users className="w-5 h-5 text-emerald-400" />
                )}
              </div>
              <div>
                <h1 className="text-lg font-bold">
                  {step === "live-match"
                    ? `Match ${currentMatchIndex + 1} of ${fixtures.length}`
                    : "Create League Tournament"}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {tournamentId || "Round-robin format"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Progress */}
      <div className="border-b border-border bg-card/30">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm overflow-x-auto">
            {steps.map((s, idx) => (
              <div key={s.num} className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-2 ${
                    currentStepNumber === s.num
                      ? "text-emerald-400"
                      : currentStepNumber > s.num
                      ? "text-emerald-400/60"
                      : "text-muted-foreground"
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                      currentStepNumber === s.num
                        ? "bg-emerald-400 text-background"
                        : currentStepNumber > s.num
                        ? "bg-emerald-400/20 text-emerald-400"
                        : "bg-muted"
                    }`}
                  >
                    {currentStepNumber > s.num ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      s.num
                    )}
                  </div>
                  <span className="hidden sm:inline whitespace-nowrap">{s.label}</span>
                </div>
                {idx < steps.length - 1 && (
                  <div className="h-px w-4 sm:w-8 bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {step === "details" && (
          <TournamentForm
            tournamentType="league"
            onSubmit={handleDetailsSubmit}
          />
        )}

        {step === "teams" && (
          <TeamSetupForm
            tournamentId={tournamentId}
            numberOfTeams={numberOfTeams}
            tournamentType="league"
            onBack={() => setStep("details")}
            onSubmit={handleTeamsSubmit}
          />
        )}

        {step === "fixtures" && (
          <FixtureList
            fixtures={fixtures}
            onReorder={handleFixturesReorder}
            onStartTournament={handleStartTournament}
          />
        )}

        {step === "match-setup" && currentFixture && (
          <MatchSetup
            fixture={currentFixture}
            currentMatchIndex={currentMatchIndex}
            totalMatches={fixtures.length}
            onStartMatch={handleStartMatch}
          />
        )}

        {step === "live-match" && currentFixture && (
          <LiveMatch
            fixture={currentFixture}
            onMatchComplete={handleMatchComplete}
          />
        )}

        {step === "complete" && (
          <Card className="max-w-lg mx-auto text-center">
            <CardHeader>
              <div className="mx-auto p-4 rounded-full bg-emerald-400/10 mb-4">
                <Trophy className="w-8 h-8 text-emerald-400" />
              </div>
              <CardTitle>Tournament Complete!</CardTitle>
              <CardDescription>
                {tournamentId} has finished with all {fixtures.length} matches played.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Winner */}
              <div className="p-4 rounded-lg bg-muted/50 border">
                <p className="text-sm text-muted-foreground mb-2">Champion</p>
                <div className="flex items-center justify-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full border-2 border-amber-400"
                    style={{ backgroundColor: getWinner().color }}
                  />
                  <span className="text-xl font-bold">{getWinner().name}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Matches</p>
                  <p className="text-xl font-bold">{fixtures.length}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Teams</p>
                  <p className="text-xl font-bold">{teams.length}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Goals</p>
                  <p className="text-xl font-bold">{getTotalGoals()}</p>
                </div>
              </div>

              <div className="flex gap-2 justify-center pt-4">
                <Button asChild variant="outline">
                  <Link href="/">Back to Home</Link>
                </Button>
                <Button asChild>
                  <Link href="/tournament/league">View Standings</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
