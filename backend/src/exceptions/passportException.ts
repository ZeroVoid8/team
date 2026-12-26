import { errorsJWT } from "@/interfaces/IErrorsJwt";

/** Handle passport-jwt exceptions. */
export const exceptionPassport = (
  err: null,
  info: Error | undefined
): string => {
  const { [<string>info?.message]: errorType } = errorsJWT;
  return err ?? errorType ?? "Whitaut Authorization"
};
