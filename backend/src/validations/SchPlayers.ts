import { createDto } from "@/dtos/player.dto";
import { Roles } from "@/interfaces/IAuth";
import { Characters } from "@/interfaces/IPlayers";
import { errorValidation } from "@/validations/ErrorMessages";
import Joi from "joi";
import { signupSchema } from "./SchSignup";
const { players, signup } = errorValidation;

/**Validation scheme to get all the players */
export const allPlayersSchema = Joi.object().keys({
  server: Joi.string()
    .min(4)
    .max(10)
    .trim()
    .required()
    .messages(players.allPlayers.server),
});

export const allAttendanceSchema = Joi.object().keys({
  server: Joi.string()
    .min(4)
    .max(10)
    .trim()
    .required()
    .messages(players.allPlayers.server),
});

/**Validation scheme for creating player accounts */
export const createPlayerSchema = Joi.object<createDto>({
  user: signupSchema.keys({
    user_role: Joi.string()
      .required()
      .valid(Roles.USUARIO)
      .messages(players.create.user_role),
  }),
  player: Joi.object({
    nick: Joi.string().min(5).max(10).trim().required().messages(signup.nick),

    ctr: Joi.string()
      .min(2)
      .max(4)
      .trim()
      .valid(...Object.values(Characters))
      .required()
      .messages(signup.ctr),
  }).required(),
});

/**Validation scheme for remove player account */
export const removePlayerSchema = Joi.object().keys({
  id: Joi.string().trim().required().messages(players.remove.id),
});

/*Validation scheme for Create player character*/
export const createCharacterSchema = Joi.object({
  id: Joi.string().trim().required().messages(players.createCharacter.id),
  character: Joi.object({
    nick: Joi.string()
      .min(5)
      .max(10)
      .trim()
      .required()
      .messages(players.createCharacter.nick),

    ctr: Joi.string()
      .min(2)
      .max(4)
      .trim()
      .valid(...Object.values(Characters))
      .required()
      .messages(players.createCharacter.ctr),
  }).required(),
});

/*Validation scheme for Remove player character.*/
export const removeCharacterSchema = Joi.object({}).keys({
  id: Joi.string().trim().required().messages(players.removeCharacter.id),
});

/*Validation scheme for Remove player attendance (Characters)*/
export const createAttendanceSchema = Joi.object().keys({
  id: Joi.string().trim().required().messages(players.createAttendance.id),
});

/*Validation scheme for Remove player attendance (Characters)*/
export const cancenlAttendanceSchema = Joi.object().keys({
  id: Joi.string().trim().required().messages(players.cancelAttendance.id),
});
