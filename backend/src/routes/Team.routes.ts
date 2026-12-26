import {
  allTeams,
  createTeam,
  disbanTeam,
  playerExchange,
} from "@/controllers/Team.controller";
import { auth } from "@/middelwares/MwAuth";
import { SchemasValidator } from "@/validations/SchemaManager";
import {
  allTeamsSchema,
  createTeamsSchema,
  disbandTeamsSchema,
  exchangeTeamsSchema,
} from "@/validations/SchTeams";
import { Router } from "express";

const router = Router();

router.post(
  "/allTeams",
  [auth("authJwt"), SchemasValidator(allTeamsSchema)], 
  allTeams
);
router.post(
  "/create",
  [auth("authJwt"), SchemasValidator(createTeamsSchema)],
  createTeam
);
router.delete(
  "/disband",
  [auth("authJwt"), SchemasValidator(disbandTeamsSchema)],
  disbanTeam
);
router.put(
  "/exchange",
  [auth("authJwt"), SchemasValidator(exchangeTeamsSchema)],
  playerExchange
);

export { router as teamRoutes };
