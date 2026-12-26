import Joi from "joi";
import { errorValidation } from "./ErrorMessages";
const { signup, players } = errorValidation;

/**Validation scheme for all administrators.*/
export const allAdmsSchema = Joi.object().keys({
  server: Joi.string().min(6).max(10).required().messages(signup.server),
});

/**Validation scheme for remove a administrator.*/
export const removeAdmsSchema = Joi.object().keys({
  id: Joi.string().trim().required().messages(players.remove.id),
});

/**Validation scheme for banned a administrator.*/
export const bannedAdmsSchema = Joi.object().keys({
  id: Joi.string().trim().required().messages(players.remove.id),
});
