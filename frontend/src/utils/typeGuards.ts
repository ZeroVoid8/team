import { PlayerSignup } from "@/interfaces/Players";
import { ITeamMembers } from "@/interfaces/Team";


// TEAMS
export const isTeamMember = (
  player: ITeamMembers | PlayerSignup
): player is ITeamMembers => "signup_player_ref" in player;
