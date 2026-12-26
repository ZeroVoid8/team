import { prisma } from "@/connectBD";
import { AllAdmsDto, BanAdmDto, RemoveAdmDto } from "@/interfaces/IAdmin";
import { Roles } from "@/interfaces/IAuth";
import { Signup_users } from "generated/prisma/browser";

/** Get all administrators */ //✔️
export const GetAllAdms = async ({
  server,
}: AllAdmsDto): Promise<Signup_users[]> =>
  await prisma.signup_users.findMany({
    where: {
      server,
      user_role: { in: [Roles.ADMINISTRADOR, Roles.MODERADOR] },
    },
  });

/** Remove administrator */ //✔️
export const Remove = async ({ id }: RemoveAdmDto): Promise<Signup_users> =>
  await prisma.signup_users.delete({
    where: { id },
  });

/**Block administrator access */ //✔️
export const Ban = async ({ id }: BanAdmDto): Promise<Signup_users> =>
  await prisma.signup_users.update({
    where: { id },
    data: { status: false },
  });
