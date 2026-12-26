import { prisma } from "@/connectBD";
import { configSever } from "@/envConfig";
import { prismaErrorsMapper } from "@/exceptions/prismaErrorsMapper";
import { errorsCookie } from "@/interfaces/IErrosCookie";
import { signInService } from "@/services/User.service";
import { Signup_users } from "generated/prisma/client";
import { JwtPayload, verify } from "jsonwebtoken";
import passport, { DoneCallback } from "passport";
import { Strategy as CookieStrategy } from "passport-cookie";

passport.use(
  new CookieStrategy(
    {
      cookieName: configSever.cookieName,
    },
    (cookie: string, done: DoneCallback): void => {
      verify(
        cookie,
        configSever.cookie,
        async (error, decode): Promise<void> => {
          if (error) {
            const { [error.message]: errorType } = errorsCookie;
            return done({ cookie: errorType });
          }
          try {
            const user: Signup_users =
              await prisma.signup_users.findFirstOrThrow({
                where: {
                  id: (<JwtPayload>decode).id,
                },
              });
            done(null, await signInService(user));
          } catch (error) {
            done(prismaErrorsMapper(error));
          }
        }
      );
    }
  )
);
