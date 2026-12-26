import { prisma } from "@/connectBD";
import { PrismaKnownRequestErrors } from "@/exceptions/KnownRequestErrors";
import { prismaErrorsMapper } from "@/exceptions/prismaErrorsMapper";
import { signInService } from "@/services/User.service";
import { comparePassword } from "@/utils/hashPassword";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";

passport.use(
  "signin",
  new LocalStrategy(
    {
      usernameField: "email",
      passwordField: "password",
    },
    async (email, password, done): Promise<void> => {
      try {
        const user = await prisma.signup_users.findFirst({
          where: {
            email,
          },
        });

        if (!user || !comparePassword(password, user.password))
          throw PrismaKnownRequestErrors("P6364");

        done(null, await signInService(user));
      } catch (error) {
        done(prismaErrorsMapper(error));
      }
    }
  )
);
