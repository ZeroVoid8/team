import { IPlayer, IPlayerSignup } from "@/interfaces/IPlayers";
import { v4 as generatorID } from "uuid";

/** Player record constructor. */
export const buildPlayerRecord = ({
  ...player 
}: IPlayer): IPlayerSignup => {
  return {
    ...player,
    id:generatorID(),
    attendance: false,
    isTeam: false,
  };
};
