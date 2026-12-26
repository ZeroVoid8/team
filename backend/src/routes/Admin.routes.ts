import { allAdms, BanAdm, removeAdm } from "@/controllers/Admin.controller";
import { auth } from "@/middelwares/MwAuth";
import {
    allAdmsSchema,
    bannedAdmsSchema,
    removeAdmsSchema,
} from "@/validations/SchAdms";
import { SchemasValidator } from "@/validations/SchemaManager";
import { Router } from "express";

const router = Router();

router.get(
  "/allAdms",
  [auth("authJwt"), SchemasValidator(allAdmsSchema)],
  allAdms
);
router.delete(
  "/remove",
  [auth("authJwt"), SchemasValidator(removeAdmsSchema)],
  removeAdm
);
router.put(
  "/banned",
  [auth("authJwt"), SchemasValidator(bannedAdmsSchema)],
  BanAdm
);

export { router as adminRoutes };

