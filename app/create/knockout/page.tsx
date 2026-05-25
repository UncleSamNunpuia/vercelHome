"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Trophy, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TournamentForm } from "@/components/tournament-form";
import { TeamSetupForm } from "@/components/team-setup-form";
import { Team } from "@/lib/tournament-types";

type Step = "details" | "teams" | "complete";

export default function CreateKnockoutPage() {
  const [step, setStep] = useState<Step>("details");
  const [tournamentId, setTournamentId] = useState("");
  const [numberOfTeams, setNumberOfTeams] = useState(0);
  const [teams, setTeams] = useState<Team[]>([]);

  const handleDetailsSubmit = (data: { tournamentId: string; numberOfTeams: number }) => {
    setTournamentId(data.tournamentId);
    setNumberOfTeams(data.numberOfTeams);
    setStep("teams");
  };

  const handleTeamsSubmit = (submittedTeams: Team[]) => {
    setTeams(submittedTeams);
    setStep("complete");
    console.log("Tournament created:", {
      type: "knockout",
      tournamentId,
      numberOfTeams,
      teams: submittedTeams,
    });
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
              <div className="p-2 rounded-lg bg-amber-400/10 border border-amber-400/20">
                <Trophy className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Create Knockout Tournament</h1>
                <p className="text-sm text-muted-foreground">Single elimination format</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Progress */}
      <div className="border-b border-border bg-card/30">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-4 text-sm">
            <div className={`flex items-center gap-2 ${step === "details" ? "text-amber-400" : "text-muted-foreground"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${step === "details" ? "bg-amber-400 text-background" : step !== "details" ? "bg-amber-400/20 text-amber-400" : "bg-muted"}`}>
                {step !== "details" ? <CheckCircle2 className="w-4 h-4" /> : "1"}
              </div>
              <span>Details</span>
            </div>
            <div className="h-px w-8 bg-border" />
            <div className={`flex items-center gap-2 ${step === "teams" ? "text-amber-400" : "text-muted-foreground"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${step === "teams" ? "bg-amber-400 text-background" : step === "complete" ? "bg-amber-400/20 text-amber-400" : "bg-muted"}`}>
                {step === "complete" ? <CheckCircle2 className="w-4 h-4" /> : "2"}
              </div>
              <span>Teams</span>
            </div>
            <div className="h-px w-8 bg-border" />
            <div className={`flex items-center gap-2 ${step === "complete" ? "text-amber-400" : "text-muted-foreground"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${step === "complete" ? "bg-amber-400 text-background" : "bg-muted"}`}>
                {step === "complete" ? <CheckCircle2 className="w-4 h-4" /> : "3"}
              </div>
              <span>Complete</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {step === "details" && (
          <TournamentForm
            tournamentType="knockout"
            onSubmit={handleDetailsSubmit}
          />
        )}

        {step === "teams" && (
          <TeamSetupForm
            tournamentId={tournamentId}
            numberOfTeams={numberOfTeams}
            tournamentType="knockout"
            onBack={() => setStep("details")}
            onSubmit={handleTeamsSubmit}
          />
        )}

        {step === "complete" && (
          <Card className="max-w-lg mx-auto text-center">
            <CardHeader>
              <div className="mx-auto p-4 rounded-full bg-amber-400/10 mb-4">
                <CheckCircle2 className="w-8 h-8 text-amber-400" />
              </div>
              <CardTitle>Tournament Created!</CardTitle>
              <CardDescription>
                {tournamentId} has been set up with {numberOfTeams} teams.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground">
                <p>Teams registered: {teams.length}</p>
                <p>Total players: {teams.reduce((acc, t) => acc + t.players.length, 0)}</p>
                <p>Rounds to final: {Math.log2(numberOfTeams)}</p>
              </div>
              <div className="flex gap-2 justify-center">
                <Button asChild variant="outline">
                  <Link href="/">Back to Home</Link>
                </Button>
                <Button asChild className="bg-amber-600 hover:bg-amber-700">
                  <Link href="/tournament/knockout">View Bracket</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
