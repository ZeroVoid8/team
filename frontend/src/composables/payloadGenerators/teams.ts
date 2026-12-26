import {
  ICreatePayload,
  ICreateGenerator,
  IDisbandGenerator,
  ITeamMembers,
  IUpdateGenerator,
  IUpdateGeneratorPayload,
} from "@/interfaces/Team";
import { isTeamMember } from "@/utils/typeGuards";

export const generateCreateTeamPayload = ({
  players,
  name_tactic,
  server,
}: ICreatePayload): ICreateGenerator => {
  const { teamPlayers, players_id } = players.reduce<
    Pick<ICreateGenerator, "teamPlayers" | "players_id">
  >(
    (acc, { id, leader }) => ({
      teamPlayers: [...acc.teamPlayers, { id_signup_player: id, leader }],
      players_id: [...acc.players_id, id],
    }),
    {
      teamPlayers: [],
      players_id: [],
    }
  );

  return {
    name_tactic,
    server,
    teamPlayers,
    players_id,
  };
};

export const generateDisbandTeamPayload = (
  players: ITeamMembers[]
): IDisbandGenerator => {
  return players.reduce<IDisbandGenerator>(
    (acc, { id, id_team }) => ({
      players: [...acc.players, id],
      id: id_team,
    }),
    {
      players: [],
      id: "",
    }
  );
};

export const generateUpdateTeamPayload = ({
  name_tactic,
  team,
  outgoingPlayers,
}: IUpdateGeneratorPayload) => {
  console.log('team -> payload:', outgoingPlayers)

  const IDsOutgoingPlayers: string[] = outgoingPlayers.map(
    (player) => player.signup_player_ref.id
  );

  const { id_team, players } = team.reduce<IUpdateGenerator>(
    (acc, player) => {
      return {
        ...acc,
        players: [
          ...acc.players,
          {
            id_signup_player: isTeamMember(player)
              ? player.signup_player_ref.id
              : player.id,
            leader: isTeamMember(player) && player.leader,
          },
        ],
        id_team: isTeamMember(player) ? player.id_team : acc.id_team,
      };
    },
    {
      players: [],
      id_team: "",
    }
  );
  return {
    id_team,
    players,
    name_tactic,
    IDsOutgoingPlayers,
  };
};
