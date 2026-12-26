import { Roles } from "@/interfaces/IAuth";
import { Countries, PhoneValid } from "@/interfaces/IPlayers";
import Joi from "joi";
import { errorValidation } from "./ErrorMessages";
import { Signup_users } from "generated/prisma/client";
const { signup } = errorValidation;

/*Contiene al menos una letra mayúscula (A-Z).
  Contiene al menos una letra minúscula (a-z).
  Contiene al menos un dígito (0-9).
  Contiene al menos un carácter especial entre los siguientes: !, @, #, $, %, ^, &, *.
  Tiene una longitud total de al menos 10 caracteres. */

/**Validation scheme for user registration. */
export const signupSchema = Joi.object<Signup_users>({
  email: Joi.string().email().trim().required().messages(signup.email),
  password: Joi.string()
    .trim()
    .required()
    .pattern(
      /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?])(?=.*[0-9])(?=.*[a-z])(?=.{9,})/
    )
    .messages(signup.password),
  name: Joi.string().min(1).max(10).trim().required().messages(signup.name),
  phone: Joi.string()
    .pattern(PhoneValid)
    .trim()
    .required()
    .messages(signup.phone),
  country: Joi.string()
    .min(5)
    .max(10)
    .valid(...Object.values(Countries))
    .required()
    .messages(signup.country),
  user_role: Joi.string()
    .valid(Roles.ADMINISTRADOR, Roles.MODERADOR)
    .required()
    .messages(signup.user_role),
  server: Joi.string().min(6).max(10).required().messages(signup.server),
})
