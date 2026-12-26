import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { pagination } from "prisma-extension-pagination";
import { DB } from "./envConfig";

// const connectionString = `${process.env.DATABASE_URL}`;
const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: DB.DATABASE_URL }),
}).$extends(pagination());

(async () => {
  try {
    await prisma.$connect();
    console.log("Datase is connected -> 🚀");
  } catch (error) {
    await prisma.$disconnect();
    throw new Error("No se pudo conectar a la base de datos.");
  }
})();
export { prisma };
