import {
  allAttendanceReqDto,
  allPlayersReqDto,
  CancelAttendanceReqDto,
  CreateAttendanceReqDto,
  createCharacterReqDto,
  createReqDto,
  removeCharacterReqDto,
  removeReqDto,
} from "@/dtos/player.dto";
import {
  IResponseHandler,
  responseHandler,
} from "@/helpers/responses/responseHandler";
import {
  CancelAttendance,
  Create,
  CreateAttendance,
  CreteCharacter,
  GetAllAttendance,
  GetAllPlayers,
  Remove,
  RemoveCharacter,
} from "@/services/Player.service";
import { Response } from "express";

/** Get all players. */
export const allPlayers = async (
  { body: { server }, query: { page } }: allPlayersReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => GetAllPlayers({ server, page }),
    noStatus: true,
  });

/**Get all confirmed players  */
export const allAttendance = async (
  { body }: allAttendanceReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => GetAllAttendance(body),
    noStatus: true,
  });

/** Create a player record. */
export const createPlayer = async (
  { body }: createReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => Create(body),
    sucessText: "Jugador creado",
  });
/** Remove a player's registration (plus all characters). */
export const removePlayer = async (
  { body }: removeReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => Remove(body),
    sucessText: "Jugador removido",
  });

/** Create a player character. */
export const createCharacter = async (
  { body }: createCharacterReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => CreteCharacter(body),
    sucessText: "Personaje creado",
  });
/** Remove a player character. */
export const removeCharacter = async (
  { body }: removeCharacterReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => RemoveCharacter(body),
    sucessText: "Personaje removido",
  });

/** Create player attendance at the event. */
export const createAttendance = async (
  { body }: CreateAttendanceReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => CreateAttendance(body),
    sucessText: "Jugador confirmado.",
  });

/** Cancel player attendance at the event. */
export const cancelAttendance = async (
  { body }: CancelAttendanceReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => CancelAttendance(body),
    sucessText: "Confirmacion cancelada.",
  });
