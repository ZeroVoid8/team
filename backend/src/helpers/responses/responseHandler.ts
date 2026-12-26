import { prismaErrorsHanlder } from "@/exceptions/prismaException";
import { IException, ISucess } from "@/interfaces/ISucessAndExceptions";
import { Response } from "express";
import { sucessHandler } from "./successResponse";

export type IResponseHandler = Response<ISucess> | Response<IException>;

/** Handle responses from controllers. */
export const responseHandler = async <T>({
  response,
  service,
  sucessText,
  noStatus,
}: {
  response: Response<T>;
  service?: (...args: T[]) => Promise<T>;
  sucessText?: string;
  noStatus?: boolean;
}): Promise<IResponseHandler> => {
  try {
    const data = service && (await service());
    return sucessHandler(response, sucessText, data, noStatus);
  } catch (error) {
    return prismaErrorsHanlder(response, error);
  }
};
