import { Prisma } from "generated/prisma/client";
import { exceptionErrorsMessages } from "./exceptionsErrorMessages";
/** Prisma errors mapper */
export const prismaErrorsMapper = (error: unknown) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    console.log("🚀 ~ prismaErrorsMapper ~ error:", error);

    const { [error.code]: errorFixed } = {
      ...exceptionErrorsMessages.ErrorFixed,
    };
    return errorFixed;
  }
  return error;
};
