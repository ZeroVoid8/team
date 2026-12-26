import { prisma } from "@/connectBD";
import { authToken } from "@/envConfig";
import { PrismaKnownRequestErrors } from "@/exceptions/KnownRequestErrors";
import { SigninDto } from "@/interfaces/ISignIn";
import { ResetPasswordDto } from "@/interfaces/ISignUp";
import { IPlayerConformation } from "@/interfaces/IUserProfile";
import { buildUserRecord } from "@/shared/BuildUserRecord";
import { createJwt } from "@/utils/creatorJwt";
import { comparePassword, encryptPassword } from "@/utils/hashPassword";
import { userProfile } from "../shared/UserProfile";
import { Signup_users } from "generated/prisma/client";

/** Sign in servervice users/players */
export const signInService = async (
  user: Signup_users,
  renewal?: string
): Promise<IPlayerConformation> => {
  const { team, playerAccount, startingPlayer } = await userProfile(
    user.id,
    renewal
  );

  const { password, ...userAccount } = user;
  return {
    success: {
      userAccount,
      playerConformation: playerAccount?.length
        ? {
            team: team ?? undefined,
            playerAccount,
            startingPlayer,
          }
        : undefined,

      jwt: createJwt(user.id, authToken.token),
    },
  };
};

/** Reset user password. */
export const ResetPassword = async ({
  email,
  password,
  newPassword,
}: ResetPasswordDto): Promise<Signup_users> => {
  const user = await prisma.signup_users.findFirst({
    where: {
      email,
    },
  });

  if (!user || !comparePassword(password, user.password))
    throw PrismaKnownRequestErrors("P6364");
  return await prisma.signup_users.update({
    where: { email },
    data: { password: encryptPassword(newPassword) },
  });
};

/** Create a user record (non-player) */
export const signUpService = async ({
  ...user
}: SigninDto): Promise<Signup_users> =>
  await prisma.signup_users.create({
    data: {
      ...buildUserRecord(user),
    },
  });
