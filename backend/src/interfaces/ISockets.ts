export const Listening = {
  allTeams: "allTeams",
  allPlayers: "allPlayers",
  allAttendance: "allAttendance",
  allNotifications: "allNotifications",
  allServers: "allServers",
  allUsers: "allUsers",
} as const;

export type ISocketListening = {
  [key in keyof typeof Listening]: (args?: string) => Promise<void>;
};
