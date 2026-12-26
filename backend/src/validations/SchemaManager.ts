import { NextFunction, Request, Response } from "express";
import { ObjectSchema } from "joi";

/** Joi schema error handler */
export const SchemasValidator =
  (schema: ObjectSchema) =>
  ({ body }: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(body);

    error?.message
      ? res.status(400).send({
          error: {
            statusType: "validationError",
            validationError: {
              message: error.details.map(({ message, type, context }) => {
                console.log("🚀 ~ message:error.details.map ~ type:", type)
                return type === "object.unknown"
                  ? `Campo ${context?.child} no permitido.`
                  : message;
              }),
            },
          },
        })
      : next();
  };
