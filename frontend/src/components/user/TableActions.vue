<template>
  <q-card-section horizontal>
    <q-item-section>
      <q-item class="w-fit gap-2">
        <q-item-section class="gap-y-1">
          <q-item-label caption class="pointer-events-none">
            <q-badge
              outline
              class="text-bold shadow-xl/3 glossy"
              color="white"
              label="Party"
            >
            </q-badge>
          </q-item-label>
          <q-item-label>
            <p class="font-slackey pointer-events-none">
              {{ party }}
            </p>
          </q-item-label>
        </q-item-section>
        <Popper arrow placement="bottom-start" class="self-center">
          <q-chip
            outline
            square
            size="md"
            :color="tacticalColor(tactic)"
            class="cursor-pointer shadow-3 transition-colors duration-500 ease-in-out font-sans glossy"
          >
            <q-item-label
              :color="tacticalColor(tactic)"
              caption
              class="text-white font-semibold shadow-xl/3"
            >
              <q-badge
                class="text-white text-bold shadow-xl/3 glossy"
                color="transparent"
                label="Team"
                size="md"
              >
              </q-badge
            ></q-item-label>
            <q-badge
              :color="tacticalColor(tactic)"
              class="glossy font-bold transition-colors duration-500 ease-in-out"
              floating
              transparent
              >{{ selectedPlayers?.length }}</q-badge
            >
          </q-chip>

          <template #content>
            <draggable-list v-model="selectedPlayers">
              <transition-group v-bind="filteredTransition">
                <q-item
                  v-for="(chtrProps, i) in selectedPlayers"
                  :key="chtrProps.id"
                  dense
                  class="m-2"
                  :class="!props.isAlternateSelection && 'pointer-events-none'"
                >
                  <q-item-section>
                    <q-btn
                      @click="disableLeader(i, chtrProps)"
                      push
                      text-color="blue-grey-13"
                      style="font-size: 10px; font-weight: bolder"
                    >
                      {{
                        isTeamMember(chtrProps)
                          ? chtrProps.signup_player_ref.nick
                          : chtrProps.nick
                      }}
                      <q-badge
                        :color="tacticalColor(tactic)"
                        floating
                        transparent
                      >
                        {{
                          isTeamMember(chtrProps)
                            ? chtrProps.signup_player_ref.ctr
                            : chtrProps.ctr
                        }}</q-badge
                      >
                      <q-badge
                        v-if="
                          isTeamMember(chtrProps) ? chtrProps.leader : i === 0
                        "
                        color="teal-13"
                        floating
                        transparent
                        class="mt-4 ml-4"
                        style="font-size: 8px"
                        >Leader</q-badge
                      >
                    </q-btn>
                  </q-item-section>
                </q-item>
              </transition-group>
            </draggable-list>
          </template>
        </Popper>
        <q-icon
          size="xs"
          class="ring-2 ring-white/10 p-0 rounded-lg shadow-xl shadow-black/1 bg-transparent cursor-pointer self-center"
        >
          <IconInfoSquareRoundedFilled />
          <q-tooltip transition-show="scale" transition-hide="scale">
            <q-list dense>
              <q-item
                v-for="{ mssg, icon } in info"
                :key="mssg"
                clickable
                v-ripple
                dense
              >
                <q-item-section avatar>
                  <q-icon size="xs" class="ring-1 ring-white/10 rounded-lg p-1"
                    ><component :is="icon" />
                  </q-icon>
                </q-item-section>

                <q-item-section> {{ mssg }}</q-item-section>
              </q-item>
            </q-list>
          </q-tooltip>
        </q-icon>
      </q-item>

      <q-chip
        square
        class="rounded-md shadow-13 glossy"
        color="indigo-1"
        style="height: 40px; width: 218px"
      >
        <q-btn
          size="lg"
          push
          round
          glossy
          text-color="white"
          class="transition-colors duration-500 ease-in-out"
          :color="tacticalColor(tactic)"
          :class="tacticalShadow(tactic)"
          @click="changeTactic"
        >
          <Transition v-bind="ClippathClasses">
            <q-icon v-if="tactic" :key="tactic" size="lg">
              <q-img
                :src="`src/assets/types_tactics/${tactic}.svg`"
                fit="scale-down"
                :ratio="4 / 3"
                no-spinner
                fetchpriority="high"
              />
            </q-icon>
          </Transition>
          <q-tooltip transition-show="scale" transition-hide="scale">
            Change tactics
          </q-tooltip>
        </q-btn>

        <div
          class="capitalize text-center whitespace-normal indent-2 font-slackey subpixel-antialiased pointer-events-none"
        >
          <Transition v-bind="ZoomClasses">
            <q-item-label v-if="tactic" :key="tactic">
              {{ tactic }}
            </q-item-label>
          </Transition>
        </div>
      </q-chip>

      <q-item-label caption class="flex justify-end gap-y-1 pr-5">
        <q-badge
          class="font-medium shadow-3 bg-transparent no-shadow pointer-events-none"
          color="gray-7"
          text-color="blue-grey-5"
          label="Press the icon to change"
        />
      </q-item-label>
    </q-item-section>
    <q-card-actions vertical class="gap-y-2">
      <q-btn
        v-if="toggleActionsTrigger"
        :disable="disableActions"
        dense
        size="md"
        push
        color="white"
        text-color="blue-grey-13"
        round
        glossy
        class="shadow-12"
        @click="$emit('alternate')"
      >
        <q-icon size="sm"><IconBlocks /></q-icon>
        <q-tooltip transition-show="scale" transition-hide="scale">
          Disband team
        </q-tooltip>
      </q-btn>
      <q-btn
        :disable="disableActions"
        dense
        size="md"
        push
        color="white"
        text-color="blue-grey-13"
        round
        glossy
        class="shadow-12"
        @click="notificarGuardado"
      >
        <q-icon size="sm"><IconDeviceFloppyFilled /></q-icon>
        <q-tooltip transition-show="scale" transition-hide="scale">
          {{ toggleActionsTrigger ? "save" : "Create" }}
        </q-tooltip>
      </q-btn>

      <q-btn
        dense
        size="md"
        push
        round
        color="white"
        class="shadow-12"
        @click="notificarCancel"
      >
        <q-icon size="sm" color="red-5"><IconSquareRoundedXFilled /></q-icon>
        <q-tooltip transition-show="scale" transition-hide="scale">
          Go back
        </q-tooltip>
      </q-btn>
    </q-card-actions>
  </q-card-section>
</template>

<script setup lang="ts">
import {
  ZoomClasses,
  ClippathClasses,
  filteredTransition,
} from "@/components/transition/CustomsTransitions";
import {
  IconInfoSquareRoundedFilled,
  IconClick,
  IconMedal,
  IconDragDrop,
  type Icon,
  IconSquareRoundedXFilled,
  IconDeviceFloppyFilled,
  IconBlocks,
} from "@tabler/icons-vue";

import { PlayerSignup } from "@/interfaces/Players";
import { ITeamMembers, Tactics, typesTactics } from "@/interfaces/Team";
import { tacticalColor, tacticalShadow } from "@/tools/tacticsColors";
import { VueDraggableNext as DraggableList } from "vue-draggable-next";
import { computed, ref, shallowRef, watch } from "vue";
import { appBus } from "@/composables/useTeamBus";
import { isTeamMember } from "@/utils/typeGuards";

const props = defineProps<{
  isAlternateSelection: boolean;
  toggleActionsTrigger: boolean;
}>();
const emit = defineEmits<{
  (e: "clearSelection"): void;
  (e: "modifySelection", chtr: ITeamMembers | PlayerSignup): void;
  (e: "alternate"): void;
}>();

const info = shallowRef<{ mssg: string; icon: Icon }[]>([
  { mssg: "  The first choice will be the leader", icon: IconMedal },
  { mssg: "  Drag the leader to the first position", icon: IconDragDrop },
  { mssg: " Click on the character to exchange", icon: IconClick },
]);

const selectedPlayers = defineModel<ITeamMembers[] | PlayerSignup[]>(
  "selectedPlayers",
  {
    default: [],
    required: true,
  }
);


/* MIENTRAS NO SEA EL LIDER (POSICION 0) EMITE modifySelection. Se encarga de modifificar jugadores sacandolos de la lista(Popper, draggable).
con la instención de generar una modificación de los miembros del eqipo.*/
const disableLeader = (index: number, prop: ITeamMembers | PlayerSignup) =>
  index !== 0 && emit("modifySelection", prop);

/** EVENTS */
const notificarGuardado = () => appBus.emit({ type: "saveAlternate" });
const notificarCancel = () => appBus.emit({ type: "cancel" });
const disableActions = computed(() => selectedPlayers.value.length <= 4);

const party = ref<number>();
const tactic = defineModel<Tactics>("tactic", {
  default: "Attack",
  required: true,
});
const tactics: Tactics[] = Object.values(typesTactics);
const changeTactic = (): Tactics =>
  (tactic.value =
    tactics[(tactics.indexOf(tactic.value) + 1) % tactics.length]);

watch(
  () => selectedPlayers.value[0],
  (firstItem) => {
    if (firstItem && "team_ref" in firstItem) {
      tactic.value = firstItem.team_ref.name_tactic;
      party.value = firstItem.team_ref.party;
      return;
    }
  },
  { immediate: true }
);
</script>

<style scoped lang="scss">
.font-slackey {
  @include fontSlackey;
  font-size: 2em;
}
</style>
