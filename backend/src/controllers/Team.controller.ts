import {
  AllTeamReqDto,
  CreateReqDto,
  DisbandReqDto,
  PlayerExchangeReqDto,
} from "@/dtos/team.dto";
import {
  IResponseHandler,
  responseHandler,
} from "@/helpers/responses/responseHandler";
import {
  Create,
  Disband,
  GetAllTeams,
  UpdateTeam,
} from "@/services/Team.service";
import { Response } from "express";

/** Get all teams */
export const allTeams = async (
  { body }: AllTeamReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => GetAllTeams(body),
    noStatus: true,
  });

/** Create team */
export const createTeam = async (
  { body }: CreateReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => Create(body),
    sucessText: "Team creado",
  });

/** Disban team */
export const disbanTeam = async (
  { body }: DisbandReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => Disband(body),
    sucessText: "Team disuelto",
  });

/** Player exchange */
export const playerExchange = async (
  { body }: PlayerExchangeReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => UpdateTeam(body),
    sucessText: "Jugador relevado",
  });
