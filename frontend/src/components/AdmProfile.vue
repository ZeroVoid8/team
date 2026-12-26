<template>
  <Transition v-bind="FadeslideClasses">
    <q-card
      flat
      dark
      bordered
      class="bg-transparent rounded-lg ring-1 ring-white/20"
    >
      <user-profile :default-opened="true">
        <template #actions>
          <fieldset
            class="ring-1 ring-white/10 p-0 rounded-lg shadow-xl shadow-black/15"
          >
            <legend
              class="text-left text-xs text-white ml-4 px-2 py-0 pointer-events-none"
            >
              Servers
            </legend>
            <!-- <div
              class="relative flex h-[50px] w-full flex-col items-center justify-center overflow-hidden rounded-md"
            >
              <div class="absolute inset-0 h-screen w-full">
                <sparkles-user
                  background="transparent"
                  :min-size="0.8"
                  :max-size="2"
                  :particle-density="800"
                  class="size-full"
                  particle-color="#FFFFFF"
                />
              </div>
               <h1
                class="relative z-20 text-center text-3xl font-bold text-black lg:text-6xl md:text-7xl dark:text-white"
              >
                Build great products
              </h1>
            </div> -->
            <q-select
              v-model="serverFromStore"
              :options="options"
              :option-disable="disableCurrentServer"
              mapOptions
              optionsDense
              borderless
              dense
              noErrorIcon
              color="indigo"
              dark
              hideDropdownIcon
              useChips
              class="text-white p-0"
            >
              <template v-slot:selected>
                <span class="text-semibold">Mu:</span>
                <Transition v-bind="ZoomClasses">
                  <q-chip
                    :key="serverFromStore.label"
                    dense
                    square
                    color="white"
                    text-color="primary"
                    class="text-bold shadow-10"
                  >
                    {{ serverFromStore.label }}
                  </q-chip>
                </Transition>
              </template>
              <template #prepend>
                <q-icon
                  size="sm"
                  color="white"
                  class="p-1 mx-2 shadow-lg ring-1 ring-white/10 rounded-lg"
                >
                  <IconServer color="white" />
                </q-icon>
              </template>
              <template #append>
                <q-icon class="mx-2 rounded-full" size="sm">
                  <IconSquareRoundedChevronDown />
                </q-icon>
              </template>
            </q-select>
          </fieldset>
          <q-item-label class="row justify-self-start" caption>
            <q-badge
              class="font-medium shadow-3 bg-transparent no-shadow mt-2"
              color="gray-7"
              text-color="blue-grey-5"
              label=" Select an upload server"
            />
          </q-item-label>
        </template>
      </user-profile>
    </q-card>
  </Transition>
</template>

<script setup lang="ts">
import { IconSquareRoundedChevronDown, IconServer } from "@tabler/icons-vue";
import { ref, defineAsyncComponent } from "vue";
import attendingSkeleton from "@/components/skeletons/players/AttendingSkeleton.vue";
import {
  FadeslideClasses,
  ZoomClasses,
} from "@/components/transition/CustomsTransitions";

const UserProfile = defineAsyncComponent({
  loader: () => import("@/components/user/UserProfile.vue"),
  loadingComponent: attendingSkeleton,
  suspensible: false,
});

type IOptions = { label: string; value: string };

const serverFromStore = ref<IOptions>({ label: "Master", value: "Master" });
const options = ref<IOptions[]>([
  { label: "Master", value: "Master" },
  { label: "Valhalla", value: "Valhalla" },
  { label: "Heroes", value: "Heroes" },
]);

const disableCurrentServer = (option: IOptions): boolean =>
  option.value === serverFromStore.value.value;
</script>
