export type PlayerPosition = "GK" | "Outfield";
export type TournamentStatus = "active" | "completed";
export type TournamentType = "league" | "knockout" | "league-knockout";

export interface Player {
  id: string;
  name: string;
  jerseyNumber: string;
  position: PlayerPosition;
}

export interface Team {
  id: string;
  name: string;
  color: string;
  players: Player[];
  managerName: string;
}

export interface TournamentSetup {
  tournamentId: string;
  numberOfTeams: number;
  teams: Team[];
  type: TournamentType;
}

export interface Tournament {
  id: string;
  name: string;
  type: TournamentType;
  status: TournamentStatus;
  teamsCount: number;
  startDate: string;
  endDate?: string;
  winner?: string;
}

// Fixture and Match Types
export interface Goal {
  id: string;
  scorerId: string;
  scorerName: string;
  teamId: string;
  minute: number;
}

export interface Fixture {
  id: string;
  matchNumber: number;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: number;
  awayScore: number;
  goals: Goal[];
  status: "pending" | "in-progress" | "completed";
  duration: number; // in minutes
}

export const generateLeagueFixtures = (teams: Team[]): Fixture[] => {
  const fixtures: Fixture[] = [];
  let matchNumber = 1;

  for (let i = 0; i < teams.length; i++) {
    for (let j = i + 1; j < teams.length; j++) {
      fixtures.push({
        id: crypto.randomUUID(),
        matchNumber: matchNumber++,
        homeTeam: teams[i],
        awayTeam: teams[j],
        homeScore: 0,
        awayScore: 0,
        goals: [],
        status: "pending",
        duration: 0,
      });
    }
  }

  return fixtures;
};

export const createEmptyPlayer = (): Player => ({
  id: crypto.randomUUID(),
  name: "",
  jerseyNumber: "",
  position: "Outfield",
});

export const createEmptyTeam = (): Team => ({
  id: crypto.randomUUID(),
  name: "",
  color: "#10b981",
  players: Array.from({ length: 11 }, createEmptyPlayer),
  managerName: "Coach",
});
