<template>
  <q-card-section horizontal class="py-2">
    <fieldset
      class="ring-1 ring-white/10 p-0 rounded-lg shadow-xl shadow-black/15"
    >
      <legend
        class="text-left text-xs text-white ml-4 px-2 py-0 pointer-events-none"
      >
        Filter of players attending
      </legend>
      <q-input
        v-model="filter"
        borderless
        dense
        noErrorIcon
        color="indigo"
        dark
        hideBottomSpace
        maxlength="10"
        class="text-white p-0"
        :disable="disableControls"
      >
        <template #prepend>
          <q-icon
            size="sm"
            color="white"
            class="p-1 mx-2 shadow-lg ring-1 ring-white/10 rounded-lg"
          >
            <IconUserSearch />
          </q-icon>
        </template>
        <template v-slot:append>
          <q-icon
            name="close"
            size="xs"
            @click="filter = ''"
            class="cursor-pointer mx-2"
          />
        </template>
      </q-input>
    </fieldset>

    <q-card-actions vertical class="justify-end">
      <q-btn
        push
        class="ring-1 ring-white/10 rounded-lg shadow-lg"
        :disable="disableRecover"
        @click="$emit('recoverSelection')"
      >
        <q-icon
          size="sm"
          color="white"
          class="shadow-lg ring-1 ring-white/10 rounded-lg"
        >
          <IconHistory />
        </q-icon>
        <q-tooltip transition-show="scale" transition-hide="scale">
          Recover selection
        </q-tooltip>
      </q-btn>
    </q-card-actions>
  </q-card-section>
</template>

<script setup lang="ts">
import { IconUserSearch, IconHistory } from "@tabler/icons-vue";

const { disableControls, disableRecover } = defineProps<{
  disableControls?: boolean;
  disableRecover: boolean;
}>();

defineEmits<{
  (eve: "recoverSelection"): void;
}>();

const filter = defineModel<string>();
</script>
