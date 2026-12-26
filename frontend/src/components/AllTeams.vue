<template>
  <q-card
    flat
    bordered
    dark
    class="relative w-fit overflow-hidden bg-transparent rounded-lg ring-1 ring-white/20"
  >
  {{originalTeamSelection}}
    <q-card-section>
      {{ playerSelection }}
      <div
        class="bg-indigo-100 rounded-md backdrop-filter backdrop-blur-xs bg-opacity-10"
      >
        <div
          class="relative group cursor-pointer p-[0.7rem] rounded-md bg-transparent ring-1 ring-inset ring-white/10 pointer-events-none"
        >
          <p class="font-slackey-card-title line-clamp-2 text-center">Teams</p>

          <div
            class="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
          ></div>

          <div
            class="absolute bottom-0 left-[2%] right-[2%] h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent"
          ></div>
        </div>
      </div>
    </q-card-section>
    <q-separator dark />
    <q-card-section
      class="h-[530px] overflow-y-scroll overflow-scroll [&::-webkit-scrollbar]:[display:none] snap-y snap-mandatory scroll-smooth scroll-py-2"
    >
      <Transition v-bind="FadeslideClasses">
        <q-item
          v-if="allTeams"
          dense
          class="flex flex-col gap-y-4 snap-start mb-4"
          style="padding: 0px"
        >
          <listing-table
            v-for="{ id, team_players, name_tactic, party } in allTeams"
            :key="id"
            :rows="team_players"
            v-model:selected="playerSelection"
            v-model:tactic="tactic"
            @update:selected="temSelection = $event"
         
            :column-names="['LEADER', 'CLASS', 'TEAM']"
            grid-header
            use-checkbox
            table-wrapper-class="w-[350px] p-2"
            table-container-class="p-1"
          >
            <template #top-replacement>
              <q-card-section horizontal>
                <q-item-section>
                  <q-chip
                    :ripple="false"
                    square
                    class="rounded-md shadow-13 glossy"
                    color="indigo-1"
                    style="height: 40px; width: 214px"
                  >
                    <q-btn
                      size="lg"
                      push
                      round
                      glossy
                      :color="tacticalColor(name_tactic)"
                      text-color="white"
                      :class="tacticalShadow(name_tactic)"
                      class="pointer-events-none"
                    >
                      <Transition v-bind="ClippathClasses">
                        <q-icon>
                          <q-img
                            :src="`src/assets/types_tactics/${name_tactic}.svg`"
                            fit="contain"
                            :ratio="4 / 3"
                            no-spinner
                            fetchpriority="high"
                          />
                        </q-icon>
                      </Transition>
                    </q-btn>

                    <div
                      class="capitalize text-center whitespace-normal indent-2 font-slackey subpixel-antialiased pointer-events-none"
                    >
                      <Transition v-bind="ZoomClasses">
                        <q-item-label>
                          {{ name_tactic }}
                        </q-item-label>
                      </Transition>
                    </div>
                  </q-chip>
                </q-item-section>
                <q-card-actions vertical align="center" class="gap-y-2">
                  <q-item-label caption class="pointer-events-none">
                    <q-badge
                      outline
                      class="text-white text-bold shadow-xl/3 glossy"
                      :color="tacticalColor(name_tactic)"
                      label="Party"
                    >
                    </q-badge>
                  </q-item-label>
                  <q-item-label>
                    <p class="font-slackey pointer-events-none lining-nums">
                      {{ party }}
                    </p>
                  </q-item-label>
                </q-card-actions>
              </q-card-section>
            </template>
            <template #body-replacement="props">
              <div
                :style="{ display: props.team.leader ? 'block' : 'none' }"
                class="bg-transparent rounded-lg shadow-10"
              >
                <q-card-section horizontal>
                  <q-card-section>
                    <q-btn
                      flat
                      :ripple="false"
                      class="pointer-events-none font-sans font-semibold leading-6 text-white no-underline"
                    >
                      {{ props.team.signup_player_ref.nick }}
                      <q-badge
                        v-if="props.team.leader"
                        :disable="disableTeams"
                        color="green-13"
                        floating
                        class="capitalize"
                        size="sm"
                        transparent
                        outline
                        >Leader
                      </q-badge>
                    </q-btn>
                  </q-card-section>
                  <q-card-section class="pointer-events-none">
                    <q-chip
                      text-color="white"
                      :color="tacticalColor(name_tactic)"
                      square
                      class="text-lg rounded-lg font-sans text-weight-medium uppercase glossy shadow-13"
                      >{{ props.team.signup_player_ref.ctr }}</q-chip
                    >
                  </q-card-section>
                  <q-card-actions align="center">
                    <Popper arrow>
                      <template #content>
                        <div v-for="(player, i) in team_players" :key="i">
                          <q-btn
                            v-if="!player.leader"
                            size="sm"
                            color="white"
                            push
                            text-color="blue-grey"
                            class="mb-2 font-bold font-sans"
                          >
                            <q-badge
                              :color="tacticalColor(name_tactic)"
                              floating
                              transparent
                              >{{ player.signup_player_ref.ctr }}</q-badge
                            >
                            {{ player.signup_player_ref.nick }}
                          </q-btn>
                        </div>
                      </template>
                      <q-btn
                        push
                        color="white"
                        text-color="blue-grey"
                        no-caps
                        :disable="disableTeams"
                        class="text-gray-800 font-sans font-bold text-capitalize shadow-13"
                      >
                        <component :is="IconBoxMultiple5"> </component>
                      </q-btn>
                    </Popper>
                  </q-card-actions>
                </q-card-section>
              </div>
            </template>
          </listing-table>
        </q-item>
      </Transition>
    </q-card-section>
    <!-- <div
      class="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#010104]/20 via-[#0b0f19]/30 to-transparent"
    ></div> -->
  </q-card>
</template>
<script setup lang="ts">
import { storeToRefs } from "pinia";
import {
  ZoomClasses,
  ClippathClasses,
} from "@/components/transition/CustomsTransitions";
import { IconBoxMultiple5 } from "@tabler/icons-vue";
import { tacticalColor, tacticalShadow } from "@/tools/tacticsColors";
import { useTeamStore } from "@/stores/Team-store";
import { defineAsyncComponent, ref, watch } from "vue";
import { FadeslideClasses } from "@/components/transition/CustomsTransitions";
import attendingSkeleton from "@/components/skeletons/players/AttendingSkeleton.vue";
import { usePlayersStore } from "@/stores/Players-store";
import { ITeamMembers, Tactics } from "@/interfaces/Team";
import { appBus } from "@/composables/useTeamBus";
import { PlayerSignup } from "@/interfaces/Players";
// import { generateUpdateTeamPayload } from "@/composables/payloadGenerators/teams";

const temSelection = ref<ITeamMembers[] | PlayerSignup[]>([]);
const originalTeamSelection = ref<ITeamMembers[]>([]);

watch(
  () =>temSelection.value,
  (val) =>
    val?.length &&
    (originalTeamSelection.value = JSON.parse(JSON.stringify(val))),
  { deep: true, once: true }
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

// const isAlternateSelection = ref<boolean>(true)

const playerStore = usePlayersStore();
const { playerSelection, disableTeams } = storeToRefs(playerStore);

const ListingTable = defineAsyncComponent({
  loader: () => import("@/components/user/ListingTable.vue"),
  loadingComponent: attendingSkeleton,
  suspensible: false,
});
const teamStore = useTeamStore();
const { allTeams } = storeToRefs(teamStore);

watch(
  () => playerSelection.value.length,
  (teamLength: number): void => {
    if (teamLength === 5) {
      disableTeams.value = true;
    }
  }
);
const tactic = ref<Tactics>("Attack");



const update = () => {
  // const playerExchange = generateUpdateTeamPayload({
  //   name_tactic: tactic.value,
  //   team: playerSelection.value,
  //   outgoingPlayers: currentModify.value,
  // });
  console.log("🚀 ~ exchange ~ playerExchange:", temSelection.value);
};

//EVENTS
appBus.on(({ type }) => {
  if (type === "saveAlternate") {
    update();
  }
});
appBus.on(({ type }) => {
  if (type === "cancel") {
    originalTeamSelection.value = [];
  }
});
</script>

<style scoped lang="scss">
.font-slackey {
  @include fontSlackey;
  font-size: 1.8em;
}
.font-slackey-card-title {
  @include fontSlackey;
  font-size: 2.5em;
}
</style>
