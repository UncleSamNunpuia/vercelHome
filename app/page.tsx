"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Trophy,
  Users,
  GitBranch,
  Layers,
  ChevronRight,
  Plus,
  LogIn,
  LogOut,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TournamentList } from "@/components/tournament-list";
import { mockTournaments } from "@/lib/mock-tournaments";
import { TournamentType } from "@/lib/tournament-types";

type TournamentTypeSelection = TournamentType | null;

const tournamentTypes = [
  {
    id: "league" as const,
    title: "League",
    description:
      "Round-robin format where every team plays against each other. Points determine the final standings.",
    icon: Users,
    features: [
      "All teams play each other",
      "Points-based standings",
      "Goal difference tiebreaker",
    ],
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    borderColor: "border-emerald-400/30",
  },
  {
    id: "knockout" as const,
    title: "Knockout",
    description:
      "Single elimination tournament where losing teams are eliminated until one champion remains.",
    icon: GitBranch,
    features: [
      "Single elimination",
      "Bracket-style progression",
      "Direct finals",
    ],
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
    borderColor: "border-amber-400/30",
  },
  {
    id: "league-knockout" as const,
    title: "League + Knockout",
    description:
      "Group stage followed by knockout rounds. Top teams from groups advance to elimination phase.",
    icon: Layers,
    features: ["Group stage first", "Top teams qualify", "Knockout finals"],
    color: "text-sky-400",
    bgColor: "bg-sky-400/10",
    borderColor: "border-sky-400/30",
  },
];

export default function Home() {
  const [selectedType, setSelectedType] =
    useState<TournamentTypeSelection>(null);
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);

  // Check for logged in user on mount
  useEffect(() => {
    const user = localStorage.getItem("adminUser");
    if (user) {
      setLoggedInUser(user);
    }
  }, []);

  const activeTournaments = mockTournaments.filter(
    (t) => t.status === "active"
  );
  const completedTournaments = mockTournaments.filter(
    (t) => t.status === "completed"
  );

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    setLoggedInUser(null);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20">
                <Trophy className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  Football Tournament
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  Create and manage your tournaments
                </p>
              </div>
            </div>

            {/* Auth Section */}
            <div className="flex items-center gap-3">
              {loggedInUser ? (
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted">
                    <User className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">{loggedInUser}</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="gap-2"
                >
                  <Link href="/login">
                    <LogIn className="w-4 h-4" />
                    Admin Login
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 flex-1">
        {/* Tournament Lists Section */}
        <section className="mb-12 space-y-8">
          {/* Active Tournaments */}
          <TournamentList
            tournaments={activeTournaments}
            title="Active Tournaments"
            emptyMessage="No active tournaments at the moment"
          />

          {/* Completed Tournaments */}
          <TournamentList
            tournaments={completedTournaments}
            title="Tournament History"
            emptyMessage="No completed tournaments yet"
            showWinner
            showPagination
          />
        </section>

        {/* Create Tournament Section - Only visible when logged in */}
        {loggedInUser ? (
          <>
            <section className="border-t border-border pt-8 mb-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-2 text-balance">
                  Create New Tournament
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto text-balance">
                  Choose a tournament format to get started. You can set up
                  teams, fixtures, and track results.
                </p>
              </div>

              {/* Tournament Type Selection */}
              <div className="grid gap-4 md:grid-cols-3 mb-8">
                {tournamentTypes.map((type) => {
                  const Icon = type.icon;
                  const isSelected = selectedType === type.id;

                  return (
                    <Card
                      key={type.id}
                      className={`cursor-pointer transition-all duration-200 hover:scale-[1.02] ${
                        isSelected
                          ? `${type.borderColor} border-2 ${type.bgColor}`
                          : "border-border hover:border-muted-foreground/30"
                      }`}
                      onClick={() => setSelectedType(type.id)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className={`p-2.5 rounded-lg ${type.bgColor}`}>
                            <Icon className={`w-6 h-6 ${type.color}`} />
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full border-2 transition-colors ${
                              isSelected
                                ? `${type.borderColor} ${type.bgColor}`
                                : "border-muted-foreground/30"
                            }`}
                          >
                            {isSelected && (
                              <div
                                className={`w-full h-full rounded-full ${type.bgColor} flex items-center justify-center`}
                              >
                                <div
                                  className={`w-2 h-2 rounded-full ${type.color.replace("text-", "bg-")}`}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                        <CardTitle className="text-lg mt-3">
                          {type.title}
                        </CardTitle>
                        <CardDescription className="text-sm leading-relaxed">
                          {type.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <ul className="space-y-2">
                          {type.features.map((feature, index) => (
                            <li
                              key={index}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              <ChevronRight
                                className={`w-4 h-4 ${type.color}`}
                              />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {/* Action Button */}
              <div className="flex justify-center">
                <Button
                  size="lg"
                  disabled={!selectedType}
                  className="gap-2 px-8"
                  asChild={!!selectedType}
                >
                  {selectedType ? (
                    <Link href={`/create/${selectedType}`}>
                      <Plus className="w-5 h-5" />
                      Create{" "}
                      {tournamentTypes.find((t) => t.id === selectedType)?.title}{" "}
                      Tournament
                    </Link>
                  ) : (
                    <>
                      <Plus className="w-5 h-5" />
                      Select a Tournament Type
                    </>
                  )}
                </Button>
              </div>
            </section>
          </>
        ) : (
          <section className="border-t border-border pt-8">
            <Card className="border-dashed border-2 max-w-md mx-auto">
              <CardContent className="py-8 text-center">
                <div className="p-3 rounded-full bg-primary/10 w-fit mx-auto mb-4">
                  <LogIn className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">
                  Want to create a tournament?
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Login as an admin to create and manage tournaments
                </p>
                                <Button asChild className="gap-2">
                  <Link href="/login">
                    <LogIn className="w-4 h-4" />
                    Admin Login
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Info Section */}
        <section className="mt-12 pt-8 border-t border-border">
          <div className="grid gap-6 md:grid-cols-3 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-1">
                Easy Setup
              </div>
              <p className="text-sm text-muted-foreground">
                Import teams from Google Forms in seconds
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">
                Live Updates
              </div>
              <p className="text-sm text-muted-foreground">
                Track scores, standings, and stats in real-time
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">
                Full Stats
              </div>
              <p className="text-sm text-muted-foreground">
                Top scorers, clean sheets, and more
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            Football Tournament Manager - Powered by Google Forms
          </p>
        </div>
      </footer>
    </div>
  );
}
