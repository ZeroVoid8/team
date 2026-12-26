import { Router } from "express";
import { adminRoutes } from "./Admin.routes";
import { playerRoutes } from "./Player.routes";
import { serverRoutes } from "./Server.routes";
import { teamRoutes } from "./Team.routes";
import { userRoutes } from "./User.routes";

/** All app routes. */
export const routes: {
  name: `/${string}`;
  route: Router;
}[] = [
  { name: "/user", route: userRoutes },
  { name: "/admin", route: adminRoutes },
  { name: "/team", route: teamRoutes },
  { name: "/player", route: playerRoutes },
  { name: "/server", route: serverRoutes },
];
