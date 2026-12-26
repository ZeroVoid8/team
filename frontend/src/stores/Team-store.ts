import { defineStore } from "pinia";
import {
  ICreatePayload,
  IGetAllTeams,
  ICreateGenerator,
  ITeamMembers,
  IDisbandGenerator,
} from "@/interfaces/Team";
import { ref } from "vue";
import { useFetchHandler } from "@/composables/useFetchHandler";
import { server } from "@/interfaces/Servers";
import {
  generateCreateTeamPayload,
  generateDisbandTeamPayload,
} from "@/composables/payloadGenerators/teams";
import { IHttpRequestState } from "@/interfaces/Http";

export const useTeamStore = defineStore("teamStore", () => {
  const allTeams = ref<IGetAllTeams[] | undefined>([]);

  const getAllTeams = async (server: server): Promise<void> => {
    const { value } = await useFetchHandler<{ data: IGetAllTeams[] }, server>()(
      { useCache: true },
      { fetchOpts: { pathName: "team", pathValue: "allTeams", body: server } },
      "notToast"
    );
    //   console.log("🚀 ~ Teams ~ data:", value?.error);
    //   console.log("🚀 ~ Teams ~ data:", value?.data.value);
    allTeams.value = value?.data.value?.data;
    //   console.log("🚀 ~ allTeams:", allTeams);
    // };
  };
  const createTeam = async (createPayload: ICreatePayload) => {
    const team = generateCreateTeamPayload(createPayload);

    const { value } = await useFetchHandler<
      IHttpRequestState,
      ICreateGenerator
    >()(
      { useCache: false },
      { fetchOpts: { pathName: "team", pathValue: "create", body: team } },
      "useToast",
      { target: "#body", position: "top", text: "Create team" }
    );
    console.log("🚀 ~ Teams create ~ data:", value);
  };

  const disbandTeam = async (disbandPayload: ITeamMembers[]) => {
    const team = generateDisbandTeamPayload(disbandPayload);

    const { value } = await useFetchHandler<
      IHttpRequestState,
      IDisbandGenerator
    >()(
      { useCache: false },
      { fetchOpts: { pathName: "team", pathValue: "disband", body: team } },
      "useToast",
      { target: "#body", position: "top", text: "Disband team" }
    );

    console.log("🚀 ~ Teams disband ~ data:", value);
  };

  return {
    // States
    allTeams,
    // Actions
    getAllTeams,
    createTeam,
    disbandTeam,
  };
});
