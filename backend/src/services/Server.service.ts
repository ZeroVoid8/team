import { prisma } from "@/connectBD";
import { CreateDto, RemoveDto } from "@/dtos/server.dto";
import { Servers } from "generated/prisma/client";

/** All servers */ //✔️
export const GetAllServers = async (): Promise<Servers[]> =>
  await prisma.servers.findMany();

/** Create a server.*/ //✔️
export const Create = async ({ name }: CreateDto): Promise<{ name: string }> =>
  await prisma.servers.create({
    data: { name },
  });

/** Remove a server */ //✔️
export const Remove = async ({ name }: RemoveDto): Promise<{ name: string }> =>
  await prisma.servers.delete({
    where: { name },
  });
