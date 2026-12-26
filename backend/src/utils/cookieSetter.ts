import { configSever } from "@/envConfig";
import { Response } from "express";
import Jwt from "jsonwebtoken";

/** Send a cookie to the client. */
export const cookieSetter = (id: string | null, res: Response): Response => {
  const setter = Jwt.sign({ id }, configSever.cookie ?? "", {
    algorithm: "HS256",
  });

  return res.cookie(configSever.cookieName, setter, {
    httpOnly: true,
    sameSite: "none",
    secure: true,
    expires: new Date(Date.now() + 1000 * 43200),
  });
};
