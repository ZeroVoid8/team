import { prisma } from "@/connectBD";
import { prismaErrorsMapper } from "@/exceptions/prismaErrorsMapper";
import { SignupReqDto } from "@/interfaces/ISignUp";
import { signUpService } from "@/services/User.service";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";

passport.use(
  "signup",
  new LocalStrategy(
    {
      usernameField: "email",
      passwordField: "password",
      passReqToCallback: true,
    },
    async (
      { body: { user_role, server, name, country, phone } }: SignupReqDto,
      email,
      password,
      done
    ): Promise<void> => {
      try {
        const user = await prisma.signup_users.findFirst({
          where: { email },
        });

        if (user) return done({ message: "Usuario inválido!" });

        await signUpService({
          email,
          password,
          name,
          country,
          user_role,
          server,
          phone,
        });
        done(null, {
          statusType: "success",
          success: {
            message: "Usuario creado",
          },
        });
      } catch (error) {
        done(prismaErrorsMapper(error));
      }
    }
  )
);
