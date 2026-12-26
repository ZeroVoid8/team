import Joi from "joi";
import { errorValidation } from "./ErrorMessages";
import { Signup_users } from "generated/prisma/client";
const { signIn } = errorValidation;

type SigninSchema = Pick<Signup_users, "email" | "password">;

/**Validation scheme for login. */
export const signinSchema = Joi.object<SigninSchema>()
  .options({ abortEarly: false })
  .keys({
    email: Joi.string().trim().email().required().messages(signIn.email),
    password: Joi.string().trim().required().messages(signIn.password),
  });
