import { prisma } from "@/connectBD";
import {
  allAttendanceDto,
  allPlayersDto,
  CancelAttendanceDto,
  CreateAttendanceDto,
  createCharacterDto,
  createDto,
  removeCharacterDto,
  removeDto,
} from "@/dtos/player.dto";
import { PrismaKnownRequestErrors } from "@/exceptions/KnownRequestErrors";
import { IGetAllPlayers } from "@/interfaces/IPlayers";
import { buildPlayerRecord } from "@/shared/BuildPlayerRecord";
import { buildUserRecord } from "@/shared/BuildUserRecord";
import { v4 as generateID } from "uuid";
// import { io } from "..";
import { Signup_players, Signup_users } from "generated/prisma/client";

/** Get all players: */ //✔️
export const GetAllPlayers = async ({
  server,
  page,
}: allPlayersDto): Promise<IGetAllPlayers> => {
  return await prisma.signup_players
    .paginate({
      select: {
        Signup_users_ref: true,
        Team_players: { select: { id_team: true } },
      },
      where: { Signup_users_ref: { server: server } },
    })
    .withPages({ limit: 5, page: parseInt(page) || 1, includePageCount: true });
};

/**Get all attending players */ //✔️
export const GetAllAttendance = async ({
  server,
}: allAttendanceDto): Promise<Signup_players[]> =>
  await prisma.signup_players.findMany({
    where: { attendance: true, isTeam: false, Signup_users_ref: { server } },
    orderBy: { update_on: "asc" },
  });

/** Create player profile (adds a character by default). */ //✔️
export const Create = async ({
  user,
  player,
}: createDto): Promise<Signup_users> => {
  return await prisma.signup_users.create({
    data: {
      ...buildUserRecord(user),
      Signup_players: {
        create: {
          ...buildPlayerRecord(player),
        },
      },
    },
  });
};

/** Remove full player profile (plus all characters).*/ //✔️
export const Remove = async ({
  id,
}: removeDto): Promise<{ Signup_players: Signup_players[] }> => {
  return await prisma.signup_users.delete({
    where: { id },
    include: { Signup_players: true },
  });
};

/** Create single player characters. */ //✔️
export const CreteCharacter = async ({
  id,
  character,
}: createCharacterDto): Promise<Signup_players> => {
  return await prisma.$transaction(async (prisma) => {
    const currCtrsCount = await prisma.signup_players.count({
      where: { id_signIn: id },
    });
    if (currCtrsCount >= 5) throw PrismaKnownRequestErrors("P6363");
    return await prisma.signup_players.create({
      data: {
        id: generateID(),
        ...character,
        id_signIn: id,
      },
    });
  });
};

/** Remove single player characters. */ //✔️
export const RemoveCharacter = async ({
  id,
}: removeCharacterDto): Promise<Signup_players> => {
  return await prisma.signup_players.delete({
    where: { id },
  });
};

/** Create player attendance. */ //✔️
export const CreateAttendance = async ({
  id,
}: CreateAttendanceDto): Promise<Signup_players> => {
  const attendance = await prisma.signup_players.update({
    where: {
      id,
      AND: {
        attendance: false,
        isTeam: false,
      },
    },
    data: {
      attendance: true,
      attendance_notifications: {
        create: { active: true, confirmed: true, cancel: false },
      },
    },
    include: { Signup_users_ref: true },
  });
  // Object.keys(attendance)?.length &&
  //   io.emit("currentNotifications", attendance);

  return attendance;
};

/** Cancel the player's attendance.*/ //✔️
export const CancelAttendance = async ({
  id,
}: CancelAttendanceDto): Promise<Signup_players> => {
  return await prisma.signup_players.update({
    where: {
      id,
      AND: {
        attendance: true,
        isTeam: false,
      },
    },
    data: {
      attendance: false,
      isTeam: false,
      attendance_notifications: {
        create: {
          confirmed: false,
          cancel: true,
        },
      },
    },
    include: { Signup_users_ref: true },
  });
};
