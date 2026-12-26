<template>
  <Transition v-bind="FadeslideClasses">
    <q-card
      flat
      dark
      bordered
      class="bg-transparent rounded-lg ring-1 ring-white/20"
    >
      <listing-table
        v-model:selected="playerSelection"
        v-model:tactic="tactic"
        :rows="attendingPlayers"
        :column-names="['NICK', 'CLASS']"
        has-table-controls
        hasActions
        grid-header
        table-container-class="overflow-y-scroll [&::-webkit-scrollbar]:[display:none] scroll-smoot p-2
          "
        table-wrapper-class="w-[340px] p-2"
      >
    </listing-table>
    </q-card>
  </Transition>
</template>

<script setup lang="ts">
import { PlayerSignup } from "@/interfaces/Players";
import { usePlayersStore } from "@/stores/Players-store";
// import { useTeamStore } from "@/stores/Team-store";
import { storeToRefs } from "pinia";
import { computed, ref, defineAsyncComponent, watch } from "vue";
import { ITeamMembers, Tactics } from "@/interfaces/Team";
import { FadeslideClasses } from "@/components/transition/CustomsTransitions";
import attendingSkeleton from "@/components/skeletons/players/AttendingSkeleton.vue";
// import { generatePlayerExchangePayload } from "@/composables/payloadGenerators/teams";

const listingTable = defineAsyncComponent({
  loader: () => import("@/components/user/ListingTable.vue"),
  loadingComponent: attendingSkeleton,
  suspensible: false,
});

const playerStore = usePlayersStore();
const { allPlayersAttendance } = storeToRefs(playerStore);

// const { disbandTeam } = useTeamStore();

const playerSelection = ref<ITeamMembers[]>([]);

watch(
  playerSelection,
  (newVal: ITeamMembers[]): void =>
    newVal.forEach((prop, i) => (prop.leader = i === 0)),
  { deep: true }
);

const tactic = ref<Tactics>("Attack");

const attendingPlayers = computed<PlayerSignup[]>(
  () => allPlayersAttendance.value ?? []
);

// const create = async () => {
//   await createTeam({
//     players: playerSelection.value,
//     name_tactic: tactic.value,
//     server: "MASTER",
//   });
// };

// const disband = async () => {
//   await disbandTeam(playerSelection.value)

// };

// const exchange = () => {
//   const playerExchange = generatePlayerExchangePayload(playerSelection.value)
//   console.log("🚀 ~ exchange ~ playerExchange:", playerExchange)
// }
</script>
