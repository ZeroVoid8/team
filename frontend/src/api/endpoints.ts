import { Endpoints } from "src/interfaces/Api";

const API = "http://localhost:3000";
export const BASE_API = {
  baseUrl: API,
  apiBaseUrl: `${API}/api/`,
};

export const API_ENDPOINTS: Endpoints = {
  admin: {
    allAdms: { path: "admin/allAdms", method: "GET" },
    remove: { path: "admin/remove", method: "DELETE" },
    banned: { path: "admin/banned", method: "PUT" },
  },
  user: {
    signin: { path: "user/signin", method: "POST" },
    signup: { path: "user/signup", method: "POST" },
    renewalToken: { path: "user/renewalToken", method: "GET" },
    logout: { path: "user/logout", method: "GET" },
    reset_password: { path: "user/reset_password", method: "PUT" },
  },
  team: {
    allTeams: { path: "team/allTeams", method: "POST" },
    create: { path: "team/create", method: "POST" },
    disband: { path: "team/disband", method: "DELETE" },
    exchange: { path: "team/exchange", method: "PUT" },
  },
  server: {
    allServers: { path: "server/allServers", method: "GET" },
    create: { path: "server/create", method: "POST" },
    remove: { path: "server/remove", method: "DELETE" },
  },

  player: {
    allPlayers: { path: "player/allPlayers", method: "POST" },
    allAttendance: { path: "player/allAttendance", method: "POST" },
    create: { path: "player/create", method: "POST" },
    remove: { path: "player/remove", method: "DELETE" },
    createAssist: { path: "player/createAssist", method: "PUT" },
    cancelAssist: { path: "player/cancelAssist", method: "PUT" },
    createCharacter: { path: "player/createCharacter", method: "POST" },
    removeCharacter: { path: "player/removeCharacter", method: "DELETE" },
  },
} as const;
