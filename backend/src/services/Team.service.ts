import { prisma } from "@/connectBD";
import {
  AllTeamDto,
  CreateDto,
  DisbandDto,
  PlayerExchangeDto,
} from "@/dtos/team.dto";
import { Teams } from "@/interfaces/ITeams";
import { teamConstructor } from "@/shared/TeamConstructor";
import { renewalTeam } from "@/shared/RenewalTeam";
import { Signup_players, Team } from "generated/prisma/client";

/** All teams of players*/
export const GetAllTeams = async ({ server }: AllTeamDto): Promise<Teams[]> =>
  await prisma.team.findMany({
    include: {
      team_players: {
        select: {
          id: true,
          leader: true,
          id_team: true,
          team_ref: { select: { name_tactic: true, party: true } },
          signup_player_ref: true,
        },
        orderBy: {
          leader: "desc",
        },
      },
    },
    orderBy: {
      id: "asc",
    },
    where: { server },
  });

/** Create team */
export const Create = async ({ ...squad }: CreateDto): Promise<Team> => {
  const { team, teamPlayers, players_id } = teamConstructor(squad);

  const [CreateTeam] = await prisma.$transaction([
    prisma.team.create({
      data: {
        ...team,
        team_players: { createMany: { data: [...teamPlayers] } },
      },
    }),
    prisma.signup_players.updateMany({
      where: { id: { in: players_id } },
      data: { isTeam: true, attendance: false },
    }),
  ]);
  // await renewalTeam(players_id);

  return CreateTeam;
};

/** Disband team */
export const Disband = async ({
  players,
  id,
}: // server, NO es necesario el servidor para disolver un equipo.
DisbandDto): Promise<Team> => {
  const [_, disbandTeam] = await prisma.$transaction([
    prisma.signup_players.updateMany({
      where: { id: { in: players } },
      data: { isTeam: false, attendance: true },
    }),
    prisma.team.delete({
      where: {
        id,
        // server,
      },
    }),
  ]);

  // await renewalTeam(players);
  return disbandTeam;
};

/** Exchange team player for a player on standby */
export const UpdateTeam = async ({
  name_tactic,
  id_team,
  players,
  IDsOutgoingPlayers,
}: PlayerExchangeDto) => {
  return await prisma.$transaction([
    prisma.team.update({
      where: { id: id_team },
      data: { name_tactic },
    }),
    prisma.team_players.updateMany({
      where: { id: id_team },
      data: { ...players },
    }),

    prisma.signup_players.updateMany({
      where: { id: { in: players.map((players) => players.id_signup_player) } },
      data: { isTeam: true, attendance: false },
    }),
    prisma.signup_players.updateMany({
      where: { id: { in: IDsOutgoingPlayers } },
      data: { isTeam: false, attendance: true },
    }),
  ]);

  // const [_0, _1, playerExchange] = await prisma.$transaction([
  //   prisma.team_players.updateMany({
  //     where: {
  //       id: playerto_exchange,
  //     },
  //     data: { id: id_player },
  //   }),
  //   prisma.signup_players.update({
  //     where: { id: playerto_exchange },
  //     data: { isTeam: false, attendance: true },
  //   }),
  //   prisma.signup_players.update({
  //     where: { id: id_player },
  //     data: { isTeam: true, attendance: false },
  //   }),
  // ]);
  // await renewalTeam(players_id);
  // return playerExchange;
};
