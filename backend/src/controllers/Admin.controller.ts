import {
    IResponseHandler,
    responseHandler,
} from "@/helpers/responses/responseHandler";
import {
    AllAdmsReqDto,
    BanAdmReqDto,
    removeAdmReqDto,
} from "@/interfaces/IAdmin";
import { Ban, GetAllAdms, Remove } from "@/services/Admin.service";
import { Response } from "express";

export const allAdms = async (
  { body }: AllAdmsReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => GetAllAdms(body),
    noStatus: true,
  });

/** Remove adm account */
export const removeAdm = async (
  { body }: removeAdmReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => Remove(body),
    sucessText: "Adm removido",
  });

/** banned adm account */
export const BanAdm = async (
  { body }: BanAdmReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler({
    response,
    service: () => Ban(body),
    sucessText: "Adm Banned",
  });
