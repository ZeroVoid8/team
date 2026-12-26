import { ISucess } from "@/interfaces/ISucessAndExceptions";
import { Response } from "express";

/** Successful response builder. */
export const sucessHandler = <T>(
  resp: Response,
  message?: string,
  data?: T,
  noStatus?: boolean
): Response<ISucess> =>
  resp.status(200).json({
    statusType: noStatus ? undefined : "success",
    success: {
      message,
    },
    data,
  });
