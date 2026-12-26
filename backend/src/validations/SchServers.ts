import Joi from "joi";
import { errorValidation } from "./ErrorMessages";
const { signup } = errorValidation;

export const createServerSchema = Joi.object().keys({
  server: Joi.string().min(6).max(10).required().messages(signup.server),
});

export const removeServerSchema = Joi.object().keys({
  server: Joi.string().min(6).max(10).required().messages(signup.server),
});
