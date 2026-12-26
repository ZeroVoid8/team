import { configSever } from "@/envConfig";
import {
  IResponseHandler,
  responseHandler,
} from "@/helpers/responses/responseHandler";

import { ResetPasswordReqDto } from "@/interfaces/ISignUp";
import { ResetPassword } from "@/services/User.service";
import { Signup_users } from "generated/prisma/client";
import { Request, Response } from "express";

/** Reset user password. */
export const resetPassword = async (
  { body }: ResetPasswordReqDto,
  response: Response
): Promise<IResponseHandler> =>
  await responseHandler<Signup_users>({
    response,
    service: () => ResetPassword(body),
    sucessText: "Contraseña reestablecida.",
  });

/** Close session. */
export const logout = (_req: Request, response: Response) => {
  response.clearCookie(configSever.cookieName);
  responseHandler({
    response,
    sucessText: "Sesión finalizada.",
  });
};
