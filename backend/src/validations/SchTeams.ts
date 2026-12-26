import Joi from "joi";
import { errorValidation } from "./ErrorMessages";
const { teams } = errorValidation;

export const allTeamsSchema = Joi.object().keys({
  server: Joi.string()
    .min(6)
    .max(10)
    .required()
    .messages(teams.allTeams.server),
});

export const createTeamsSchema = Joi.object({
  server: Joi.string().min(6).max(10).required().messages(teams.create.server),
  name_tactic: Joi.string()
    .min(4)
    .max(10)
    .required()
    .messages(teams.create.tactic),
  teamPlayers: Joi.array()
    .length(5)
    .items(
      Joi.object({
        id_signup_player: Joi.string()
          .max(40)
          .required()
          .messages(teams.create.players.id_player),
        leader: Joi.boolean()
          .valid(true, false)
          .required()
          .messages(teams.create.players.leader),
      }).required()
    )
    .required()
    .messages(teams.create.players.players_base),
  players_id: Joi.array()
    .length(5)
    .unique()
    .items(Joi.string().required())
    .required()
    .messages(teams.create.players_id),
});

export const disbandTeamsSchema = Joi.object({
  players: Joi.array()
    .unique()
    .length(5)
    .items(Joi.string().required().messages(teams.disband.players))
    .required()
    .messages(teams.disband.players),

  id: Joi.string().max(40).required().messages(teams.disband.team),
});


export const exchangeTeamsSchema = Joi.object({
  id_team: Joi.string().required(),
  name_tactic: Joi.string().required(),
  players: Joi.array()
    .items(
      Joi.object({
        id: Joi.string().required(),
        leader: Joi.boolean().required(),
      })
    )
    .min(1)
    .required(),
    IDsOutgoingPlayers: Joi.array().items(Joi.string()).required() 
  // id_player: Joi.string()
  //   .min(6)
  //   .max(40)
  //   .required()
  //   .messages(teams.exchange.player),
  // playerto_exchange: Joi.string()
  //   .max(40)
  //   .required()
  //   .messages(teams.exchange.playerTo_exchange),
  // players_id: Joi.array()
  //   .unique()
  //   .length(5)
  //   .items(Joi.string().required().messages(teams.exchange.players))
  //   .required()
  //   .messages(teams.exchange.players),
});
