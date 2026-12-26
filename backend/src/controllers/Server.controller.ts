import { CreateReqDto, RemoveReqDto } from "@/dtos/server.dto";
import {
  IResponseHandler,
  responseHandler,
} from "@/helpers/responses/responseHandler";
import { Create, GetAllServers, Remove } from "@/services/Server.service";
import { Request, Response } from "express";

/** Get all servers*/
export const allServers = async (
  _req: Request,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => GetAllServers(),
    noStatus: true,
  });

/** Create server */
export const createServer = async (
  { body }: CreateReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => Create(body),
    sucessText: "Server creado",
  });

/** Remove server*/
export const removeServer = async (
  { body }: RemoveReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => Remove(body),
    sucessText: "Server removido",
  });
