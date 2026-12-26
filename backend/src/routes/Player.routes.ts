import {
  allAttendance,
  allPlayers,
  cancelAttendance,
  createAttendance,
  createCharacter,
  createPlayer,
  removeCharacter,
  removePlayer,
} from "@/controllers/Player.controller";
import { auth } from "@/middelwares/MwAuth";
import {
  allAttendanceSchema,
  allPlayersSchema,
  cancenlAttendanceSchema,
  createAttendanceSchema,
  createCharacterSchema,
  createPlayerSchema,
  removeCharacterSchema,
  removePlayerSchema,
} from "@/validations/SchPlayers";
import { SchemasValidator } from "@/validations/SchemaManager";
import { Router } from "express";
import rateLimit from "express-rate-limit";

const router = Router();

const playerLimiter = rateLimit({
  windowMs: 3 * 60 * 1000,
  limit: 3,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res, _next, options) =>
    res.status(options.statusCode).json({
      error: {
        statusType: "error",
        error: {
          status: 429,
          message: "Superó el limite. Intente luego de 3 minutos.",
        },
      },
    }),
});

router.post(
  "/allPlayers",
  [auth("authJwt"), SchemasValidator(allPlayersSchema)],
  allPlayers
);
router.post(
  "/allAttendance",
  [auth("authJwt"), SchemasValidator(allAttendanceSchema)],
  allAttendance
);
router.post(
  "/create",
  [auth("authJwt"), SchemasValidator(createPlayerSchema)],
  createPlayer
);
router.delete(
  "/remove",
  [auth("authJwt"), SchemasValidator(removePlayerSchema)],
  removePlayer
);
router.post(
  "/createCharacter",
  [auth("authJwt"), SchemasValidator(createCharacterSchema)],
  createCharacter
);
router.delete(
  "/removeCharacter",
  [auth("authJwt"), SchemasValidator(removeCharacterSchema)],
  removeCharacter
);
router.put(
  "/createAssist",
  [auth("authJwt"), playerLimiter, SchemasValidator(createAttendanceSchema)],
  createAttendance
);
router.put(
  "/cancelAssist",
  [auth("authJwt"), playerLimiter, SchemasValidator(cancenlAttendanceSchema)],
  cancelAttendance
);

export { router as playerRoutes };
