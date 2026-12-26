import { routes } from "@/routes/index";
import cookieParser from "cookie-parser";
import cors from "cors";
import express, { NextFunction, RequestHandler, Request, Response } from "express";
import rateLimit, { Options } from "express-rate-limit";
import helmet from "helmet";
import { configSever } from "./envConfig";

export const app = express();

app.set("trust proxy", 1);

// Middlewares
const middlewares: RequestHandler[] = [
  express.json(),
  cookieParser(),
  cors({
    origin: configSever.origin,
    credentials: true,
    methods: ['GET, POST, PUT, DELETE'],
    allowedHeaders: ["Content-type", "Authorization"],
  }),
  helmet({
    hsts: {
      maxAge: 86400,
      includeSubDomains: false
    },
  }),
  rateLimit({
    windowMs: 3 * (10 * 1000),
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: "Superó el limite. Intente luego de 5 minutos.",
    handler: (_req: Request, res: Response, _next: NextFunction, options: Options) => res.status(options.statusCode).json({
      error: {
        statusType: "error",
        error: {
          status: 429,
          message: options.statusCode
        }
      }
    }),
  }),
];

middlewares.forEach((middleware) => app.use(middleware));

// Routes
routes.map(({ name, route }) => app.use(`/api${name}`, route));
