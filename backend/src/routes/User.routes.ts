import { logout, resetPassword } from "@/controllers/User.controller";
import { signinSchema } from "@/validations/SchSignin";
import { signupSchema } from "@/validations/SchSignup";
import { SchemasValidator } from "@/validations/SchemaManager";
import { Router } from "express";
import { auth } from "../middelwares/MwAuth";

const router = Router();

router.get("/renewalToken", auth("cookie"));
router.get("/logout", logout);
router.post("/signin", [SchemasValidator(signinSchema)], auth("signin"));
router.post(
  "/signup",
  [auth("authJwt"), SchemasValidator(signupSchema)], //auth("authJwt"), 
  auth("signup")
);
router.put("/reset_password", [auth("authJwt")], resetPassword);

export { router as userRoutes };

