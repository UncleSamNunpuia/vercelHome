// Sample data structure - replace with your Google Sheets data
export interface Team {
  position: number;
  name: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export interface Player {
  rank: number;
  name: string;
  team: string;
  goals?: number;
  cleanSheets?: number;
}

// Sample league table data
export const leagueTable: Team[] = [
  { position: 1, name: "FC Champions", played: 10, won: 8, drawn: 1, lost: 1, goalsFor: 25, goalsAgainst: 8, goalDifference: 17, points: 25 },
  { position: 2, name: "United Stars", played: 10, won: 7, drawn: 2, lost: 1, goalsFor: 22, goalsAgainst: 10, goalDifference: 12, points: 23 },
  { position: 3, name: "City Rovers", played: 10, won: 6, drawn: 3, lost: 1, goalsFor: 20, goalsAgainst: 9, goalDifference: 11, points: 21 },
  { position: 4, name: "Athletic FC", played: 10, won: 6, drawn: 2, lost: 2, goalsFor: 18, goalsAgainst: 11, goalDifference: 7, points: 20 },
  { position: 5, name: "Sporting Club", played: 10, won: 5, drawn: 3, lost: 2, goalsFor: 16, goalsAgainst: 10, goalDifference: 6, points: 18 },
  { position: 6, name: "Real Town", played: 10, won: 5, drawn: 2, lost: 3, goalsFor: 15, goalsAgainst: 12, goalDifference: 3, points: 17 },
  { position: 7, name: "Dynamo FC", played: 10, won: 4, drawn: 3, lost: 3, goalsFor: 14, goalsAgainst: 13, goalDifference: 1, points: 15 },
  { position: 8, name: "Rangers United", played: 10, won: 3, drawn: 4, lost: 3, goalsFor: 12, goalsAgainst: 12, goalDifference: 0, points: 13 },
  { position: 9, name: "Phoenix FC", played: 10, won: 3, drawn: 2, lost: 5, goalsFor: 11, goalsAgainst: 15, goalDifference: -4, points: 11 },
  { position: 10, name: "Valley FC", played: 10, won: 2, drawn: 3, lost: 5, goalsFor: 9, goalsAgainst: 16, goalDifference: -7, points: 9 },
];

// Sample top scorers data
export const topScorers: Player[] = [
  { rank: 1, name: "Marcus Johnson", team: "FC Champions", goals: 12 },
  { rank: 2, name: "David Silva", team: "United Stars", goals: 10 },
  { rank: 3, name: "James Wilson", team: "City Rovers", goals: 8 },
  { rank: 4, name: "Carlos Mendez", team: "Athletic FC", goals: 7 },
  { rank: 5, name: "Michael Brown", team: "FC Champions", goals: 7 },
  { rank: 6, name: "Alex Turner", team: "Sporting Club", goals: 6 },
  { rank: 7, name: "Ryan Cooper", team: "Real Town", goals: 5 },
  { rank: 8, name: "Daniel Lee", team: "Dynamo FC", goals: 5 },
  { rank: 9, name: "Thomas White", team: "Rangers United", goals: 4 },
  { rank: 10, name: "Chris Martin", team: "Phoenix FC", goals: 4 },
];

// Sample clean sheets data
export const cleanSheets: Player[] = [
  { rank: 1, name: "John Smith", team: "FC Champions", cleanSheets: 6 },
  { rank: 2, name: "Peter Jones", team: "City Rovers", cleanSheets: 5 },
  { rank: 3, name: "Mark Davis", team: "United Stars", cleanSheets: 5 },
  { rank: 4, name: "Steve Williams", team: "Athletic FC", cleanSheets: 4 },
  { rank: 5, name: "Paul Taylor", team: "Sporting Club", cleanSheets: 4 },
  { rank: 6, name: "Kevin Anderson", team: "Real Town", cleanSheets: 3 },
  { rank: 7, name: "Robert Clark", team: "Dynamo FC", cleanSheets: 3 },
  { rank: 8, name: "Brian Walker", team: "Rangers United", cleanSheets: 2 },
  { rank: 9, name: "Gary Hall", team: "Phoenix FC", cleanSheets: 2 },
  { rank: 10, name: "Neil Young", team: "Valley FC", cleanSheets: 1 },
];
