import { exceptionPassport } from "@/exceptions/passportException";
import { IPlayerConformation } from "@/interfaces/IUserProfile";
import { cookieSetter } from "@/utils/cookieSetter";
import { NextFunction, Request, Response } from "express";
import passport from "passport";

/** Authentication middleware. Use Passport to authenticate the user using a dynamic strategy name handling responses accordingly.
 */
export const auth =
  (name: string) =>
  (req: Request, res: Response, next: NextFunction): void => {
    passport.authenticate(
      name,
      { session: false },
      (err: null, user: false | IPlayerConformation, info?: Error) => {
        if (err !== null || !user) {
          return res.status(401).json({
            error: {
              statusType:"error",
              error:{
                status: 401,
                message: exceptionPassport(err, info),
              }
            },
          });
        }

        // Ignores the jwt response when the token is valid.
        if (["id", "iat", "exp"].every((keys) => keys in user)) return next();
        cookieSetter(user.success.userAccount?.id, res);
        res.status(200).json(user);
        next();
      }
    )(req, res, next);
  };
