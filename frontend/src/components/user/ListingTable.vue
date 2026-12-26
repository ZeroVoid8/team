<template>
  <!-- overflow-hidden  -->
  <q-card
    class="transition-[max-height] duration-500 ease-in rounded-lg shadow-2xl shadow-indigo-500/30 bg-transparent"
    :class="`${
      showActions ? 'max-h-screen' : 'max-h-[520px]'
    } ${tableWrapperClass}`"
    flat
    bordered
    dark
  >

    <Transition v-bind="ZoomFadeClasses">
      <q-card-section v-if="showActions && hasActions">
        <table-actions
          v-model:tactic="tactic"
          v-model:selected-players="selected"
          :is-alternate-selection="isAlternateSelection"
          :toggle-actions-trigger="toggleActionsTrigger"
          @cancel="handleClearSelection"
          @modify-selection="modifySelection"
        >
        </table-actions>
      </q-card-section>
    </Transition>
    <q-separator v-if="showActions && hasActions" dark class="-mx-2" />
    <q-table
      :rows="rows"
      :filter="playersFilter"
      :grid-header="gridHeader"
      v-model:selected="selected"
      v-model:pagination="rowPaginator"
      selection="multiple"
      @update:selected="(props) => onSelected(props)"
      hide-selected-banner
      grid
      row-key="id"
      color="white"
      flat
      dark
      dense
      bordered
      hide-pagination
      no-results-label="Sin coincidencias."
      class="bg-transparent"
      :card-container-class="`bg-transparent rounded-lg ring-1 ring-white/20 ${tableContainerClass}`"
    >
      <template #top>
        <Transition v-bind="ZoomFadeClasses">
          <slot
            name="top-replacement"
            v-if="$slots['top-replacement'] || hasTableControls"
          >
            <table-controls
              v-model="playersFilter"
              :disable-recover="disableRecover"
              @recover-selection="recoverSelection"
            />
          </slot>
        </Transition>
      </template>
      <template #header="props">
        <q-toolbar
          class="rounded-lg bg-slate-200 shadow-2xl shadow-indigo-500/40 glossy"
        >
          <q-item-section class="inline-block">
            <div v-if="!!useCheckbox" class="inline-flex items-center">
              <label
                class="flex items-center cursor-pointer relative px-1 ring-1 ring-white rounded-lg shadow-lg"
              >
                <input
                  v-model="props.selected"
                  checked
                  type="checkbox"
                  :disabled="disableTeams"
                  class="peer h-7 w-5 cursor-pointer appearance-none rounded-lg shadow-lg"
                />

                <span class="absolute text-white">
                  <IconEditCircle />
                  <q-tooltip transition-show="scale" transition-hide="scale"
                    >Modify team</q-tooltip
                  >
                </span>
              </label>
            </div>

            <q-btn
              v-else
              push
              color="white"
              text-color="blue-grey"
              glossy
              size="sm"
              padding="8px"
              class="shadow-12"
              :disable="disableClearSelection"
              @click="handleClearSelection"
            >
              <q-icon>
                <component :is="disableControls ? IconEraser : IconEraserOff" />
              </q-icon>
              <q-tooltip transition-show="scale" transition-hide="scale">
                Clear list
              </q-tooltip>
              <q-badge
                v-if="!showActions"
                color="teal-13"
                class="glossy font-bold"
                floating
                >{{ selected?.length }}</q-badge
              >
            </q-btn>
          </q-item-section>
          <q-item-section v-for="(label, i) in columnNames" :key="i">
            <q-item-label class="text-center font-sans uppercase">
              <q-badge
                color="indigo-5"
                class="px-2 outline outline-offset-2 outline-1 ring-2 ring-indigo-50 rounded-md pointer-events-none font-sans text-weight-medium shadow-13 glossy"
                >{{ label }}</q-badge
              >
            </q-item-label>
          </q-item-section>
        </q-toolbar>
      </template>
      <template #item="props">
        <slot
          name="body-replacement"
          :team="props.row"
          :externalDisable="disableTeams"
        >
          <q-intersection
            :key="props.row.id"
            transition="scale"
            class="w-full h-16"
          >
            <q-list
              bordered
              separator
              dark
              class="bg-transparent shadow-xl rounded-md"
            >
              <q-item tag="label" v-ripple :disable="disableControls">
                <q-item-section class="grid justify-items-start">
                  <q-checkbox
                    v-model="props.selected"
                    :val="props.row"
                    color="teal-13"
                    dark
                    :disable="disableControls"
                  />
                </q-item-section>
                <q-item-section>
                  <q-btn
                    :disable="disableControls"
                    dense
                    flat
                    size="sm"
                    :ripple="false"
                    class="shadow-12 font-semibold font-sans tracking-wide"
                    style="border-radius: 6px"
                  >
                    {{ props.row.nick }}

                    <q-tooltip transition-show="scale" transition-hide="scale"
                      >📅 Confirmation:
                      {{
                        DateTime.fromISO(
                          props.row.update_on.toString()
                        ).toFormat("f")
                      }}
                    </q-tooltip></q-btn
                  >
                </q-item-section>
                <q-item-section>
                  <q-item-label caption class="text-center">
                    <q-badge
                      outline
                      class="text-bold shadow-xl glossy text-right"
                      color="white"
                    >
                      <q-tooltip
                        transition-show="scale"
                        transition-hide="scale"
                      >
                        {{ getClassName(props.row.ctr) }}
                      </q-tooltip>
                      {{ props.row.ctr }}
                    </q-badge>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-intersection>
        </slot>
      </template>
      <template #no-data>
        <div class="full-width row flex-center text-orange q-gutter-sm py-4">
          <q-chip color="orange" outline square class="p-4 indent-2 shadow-10">
            <q-icon size="1.5em">
              <IconUserShare color="orange" />
            </q-icon>
            <span class="text-bold text-sm pointer-events-none"
              >No matches
            </span>
          </q-chip>
        </div>
      </template>
    </q-table>

    <!-- TFOOT TABLE -->
    <q-card-actions v-if="$slots.pagination">
      <slot name="pagination"></slot>
      <!-- <q-pagination
      v-model="binding.pagination.page"
      color="grey-7"
      :max="binding.pagination.pagesNumber"
      size="sm"
      ripple
      glossy
      class="font-sans font-bolder shadow-12"
    /> -->
    </q-card-actions>
  </q-card>
</template>

<script setup lang="ts">
import { classes, PlayerSignup } from "@/interfaces/Players";
import { DateTime } from "ts-luxon";
import { computed, ref, watch } from "vue";
import {
  IconUserShare,
  IconEditCircle,
  IconEraserOff,
  IconEraser,
} from "@tabler/icons-vue";
import { ZoomFadeClasses } from "@/components/transition/CustomsTransitions";
import { useRefHistory } from "@vueuse/core";
import { VueClassProp } from "quasar";
import { ITeamMembers, Tactics, typesTactics } from "@/interfaces/Team";
import { storeToRefs } from "pinia";
import TableControls from "@/components/user/TableControls.vue";
import TableActions from "@/components/user/TableActions.vue";
import { usePlayersStore } from "@/stores/Players-store";
import { appBus } from "@/composables/useTeamBus";
const playerStore = usePlayersStore();
const { playerSelection, disableTeams } = storeToRefs(playerStore);

type Pagination = {
  sortBy: string;
  descending: boolean;
  page: number;
  rowsPerPage?: number;
  pagesNumber: number;
};

const props = withDefaults(
  defineProps<{
    rows: PlayerSignup[] | ITeamMembers[];
    columnNames: string[];
    gridHeader?: boolean;
    hasActions?: boolean;
    hasTableControls?: boolean;
    tableContainerClass?: VueClassProp;
    tableWrapperClass?: VueClassProp;
    useCheckbox?: boolean;
  }>(),
  {
    rows: ({ rows }) => rows || [],
    columnNames: undefined,
    expandableBody: false,
    gridHeader: false,
    hasActions: false,
    hasTableControls: false,
    tableContainerClass: undefined,
    tableWrapperClass: undefined,
    useCheckbox: false,
  }
);

const emit = defineEmits<{
  (e: "alternate"): void;
}>();

defineSlots<{
  pagination(): any;
  ["body-replacement"](props: { team: any; externalDisable: boolean }): any;
  ["top-replacement"](): any;
}>();
const tactics: Tactics[] = Object.values(typesTactics);
const onSelected = (players: any) => {
  console.log(props);
  playerSelection.value = players; //Sincroniza a AllTeams para actualizar un equipo.
  tactic.value = !isAlternateSelection.value
    ? tactics[(tactics.indexOf(tactic.value) + 1) % tactics.length]
    : tactic.value;
};

/**--------------------
  TABLE ACTIONS
----------------------*/
const tactic = defineModel<Tactics>("tactic", {
  default: "Attack",
});

const selected = defineModel<ITeamMembers[] | PlayerSignup[]>("selected", {
  default: [],
  required: true,
});

const rowPaginator = defineModel<Pagination>("rowPaginator");

const getClassName = (key: keyof typeof classes) => classes[key];

/** Desactiva el componente AllTeams */
// watch(
//   () => selected.value.length,
//   (selectedLength) => {
//     if (selectedLength === 5) {
//       console.log(selected.value);
//       disableTeams.value = true;
//     }
//   }
// );
/*-----------------------------------------------
TABLE CONTROLS
----------------------------------------------*/
const playersFilter = ref<string>("");
const disableClearSelection = computed<boolean>(
  () => [0, 5].includes(selected.value.length) || toggleActionsTrigger.value
);
const disableControls = computed<boolean>(() => selected.value.length === 5);

/*--------------------------------------
SELECTION ACTIONS:
----------------------------------------*/
const toggleActionsTrigger = ref<boolean>(false);

/** Activa/muestra el componente TableActions */
const isAlternateSelection = ref<boolean>(false); //En true indica que el componente TableActions está activo por seleccion de AllTeams.
const showActions = computed<boolean>(
  () => selected.value.length === 5 || isAlternateSelection.value
);

/** Vigila que AllAttendance haya seleccionado un equipo. */
watch(
  () => playerSelection.value.length,
  (selectionLength: number) => {
    if (selectionLength === 5) {
      selected.value = playerSelection.value; // Enlaza AllTeams con PlayerAttending.
      isAlternateSelection.value = true; //Activa/muestra el comp TableActions por seleccion de AllTeams.
      toggleActionsTrigger.value = true; // Muestra/activa las acciones (botones).
      disableTeams.value = true;
      //hasTableControls.value = false; // Oculta el top de la tabla (filtro y recover selection).
    }
  }
);

const { undo, history } = useRefHistory(selected, {
  capacity: 5,
  deep: true,
});
const disableRecover = computed<boolean>(
  () =>
    history.value.length < 2 ||
    selected.value.length > 0 ||
    history.value[1].snapshot.length < 5
);
const recoverSelection = (): void => undo();

const currentModify = ref<(ITeamMembers | PlayerSignup)[]>([]);
/*Jugadores vistos en el componente TableActions (Popper, draggable).
Este evento se encarga de modifificar la lista de jugadores sacandolos,
modificando el equipo selecionado.*/
const modifySelection = (chtr: ITeamMembers | PlayerSignup) => {
  const index = selected.value.findIndex((obj) => obj.id === chtr.id);
  if (index !== -1) {
    selected.value.splice(index, 1);

    currentModify.value = [...currentModify.value, chtr];
  }
};

const handleClearSelection = () => (
  (selected.value = []),
  (playerSelection.value = []),
  (toggleActionsTrigger.value = false),
  (disableTeams.value = false),
  (isAlternateSelection.value = false)
);

appBus.on(({ type }) => {
  if (type === "cancel") {
    handleClearSelection();
  }
});
</script>
