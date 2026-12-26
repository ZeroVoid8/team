import { ITeamConstructor, CreateDto } from "@/dtos/team.dto";
import { Team } from "generated/prisma/client";

/** Team record constructor. */
export const teamConstructor = ({
  name_tactic,
  server,
  teamPlayers,
  players_id,
}: CreateDto): ITeamConstructor => {
  const team: Omit<Team, "id"> = {
    // id: generateID(),
    name_tactic,
    server,
    party: Math.floor(1000 + Math.random() * 9000),
  };
  // const players = teamPlayers.map((data) => ({
  //   ...data,
  //   // id: generateID(),
  // }));

  return { team, teamPlayers, players_id };
};
