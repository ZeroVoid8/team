import { Prisma } from "generated/prisma/client";

/** Create an exception using prisma (Use prismaErrorsMapper) */
export const PrismaKnownRequestErrors = (
  code: string
): Prisma.PrismaClientKnownRequestError => {
  throw new Prisma.PrismaClientKnownRequestError("", {
    code,
    clientVersion: "",
  });
};
