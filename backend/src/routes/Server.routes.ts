import {
    allServers,
    createServer,
    removeServer,
} from "@/controllers/Server.controller";
import { auth } from "@/middelwares/MwAuth";
import { SchemasValidator } from "@/validations/SchemaManager";
import {
    createServerSchema,
    removeServerSchema,
} from "@/validations/SchServers";
import { Router } from "express";

const router = Router();

router.get("/allServers", [auth("authJwt")], allServers);
router.post(
  "/create",
  [auth("authJwt"), SchemasValidator(createServerSchema)],
  createServer
);
router.delete(
  "/remove",
  [auth("authJwt"), SchemasValidator(removeServerSchema)],
  removeServer
);

export { router as serverRoutes };

