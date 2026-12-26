import { IException } from "@/interfaces/ISucessAndExceptions";
import { Response } from "express";
import { prismaErrorsMapper } from "./prismaErrorsMapper";
import { Prisma } from "generated/prisma/client";

/** Prisma exception handler */
export const prismaErrorsHanlder = (
  resp: Response,
  error: unknown
): Response<IException> => {
  console.log("🚀 ~ error:", error);
  return error instanceof Prisma.PrismaClientKnownRequestError
    ? resp.status(400).json({
        error: {
          statusType: "error",
          error: {
            message: prismaErrorsMapper(error),
          },
        },
      })
    : resp.status(500).json({
        error: {
          statusType: "error",
          error: {
            message: "Internal Server Error",
          },
        },
      });
};
