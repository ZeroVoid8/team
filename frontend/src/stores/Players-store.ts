import { defineStore } from "pinia";
import { IGetAllPlayers, PlayerSignup } from "@/interfaces/Players";
import { ref } from "vue";
import { useFetchHandler } from "@/composables/useFetchHandler";
import { server } from "@/interfaces/Servers";
import { ITeamMembers } from "@/interfaces/Team";

export const usePlayersStore = defineStore("playersStore", () => {
  const allPlayers = ref<IGetAllPlayers>();
  const allPlayersAttendance = ref<PlayerSignup[] | undefined>([]);
  /** playerSelection: Sincroniza la selección de Teams ->  playerAttending -> TableActions */
  const playerSelection = ref<PlayerSignup[] | ITeamMembers[]>([]);
  const disableTeams = ref<boolean>(false);

  const getAllPlayersAttendance = async (server: server): Promise<void> => {
    const { value } = await useFetchHandler<{ data: PlayerSignup[] }, server>()(
      { useCache: true },
      {
        fetchOpts: {
          pathName: "player",
          pathValue: "allAttendance",
          body: server,
        },
      },
      "notToast"
    );
    console.log("🚀 ~ getAllPlayersAttendance ~ error:", value?.error);
    console.log("🚀 ~ getAllPlayersAttendance ~ data:", value?.data);
    allPlayersAttendance.value = value?.data.value?.data;
  };

  return {
    // States
    playerSelection,
    allPlayers,
    allPlayersAttendance,
    disableTeams,

    //Actions
    getAllPlayersAttendance,
  };
});
