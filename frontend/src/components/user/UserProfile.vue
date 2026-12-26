<template>
  <q-card
    class="max-w-xs relative ring-white/30 rounded-lg shadow-2xl shadow-indigo-500/30 bg-transparent"
    flat
    bordered
    dark
  >
    <div class="bg-transparent rounded-md shadow-xl">
      <div
        class="relative rounded-md bg-transparent ring-1 ring-inset ring-white/10 pointer-events-none"
      >
        <q-card-section
          class="font-slackey pointer-events-none text-white"
          style="
            /* background-image: linear-gradient(
              to top,
              rgba(85, 77, 173, 0.2) 0%,
              rgba(224, 231, 255, 0) 40%
            );
            background-size: cover;
            background-position: center;
            width: 100%;
            height: 100%; */
          
          "
        >
          <!-- <div
            class="absolute inset-0 z-20 bg-gradient-to-t from-black/30 to-transparent"
          ></div> -->
          <div class="relative size-full rounded-md">
            <sparkles-user
              background="transparent"
              :min-size="0.8"
              :max-size="2"
              :particle-density="100"
              class="size-full absolute inset-0"
              particle-color="#FFFFFF"
            />
            <figure>
              <!-- left-[50%] transform -translate-x-[50%] -translate-y-[34%] -->
              <q-img
                src="@/assets/muCharacters.png"
                no-spinner
                fetchpriority="high"
                class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 saturate-[0.9] contrast-[0.9]"
                style="
                  /* height: 180px; */
                  mask-image: linear-gradient(
                    to top,
                    transparent 20%,
                    black 60%
                  );
                  mask-size: cover;
                  mask-repeat: no-repeat;
                  clip-path: polygon(0 0, 100% 0, 100% 80%, 0 80%);
                "
              />
              <figcaption class="transform translate-y-[34%]">
                {{ headerTitle }}
              </figcaption>
            </figure>
          </div>
        </q-card-section>

        <div
          class="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
        ></div>

        <div
          class="absolute bottom-0 left-[2%] right-[2%] h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent"
        ></div>
      </div>
    </div>

    <!-- <q-separator dark /> -->
    <q-card-section> <slot name="actions"></slot></q-card-section>
    <!-- BODY -->
    <q-separator dark />
    <q-card-section class="w-full">
      <q-expansion-item
        :default-opened="defaultOpened"
        expand-icon-toggle
        dense
        header-class="rounded-lg shadow-2xl shadow-indigo-500/30 ring-1 ring-inset ring-white/30"
      >
        <template #header>
          <q-list separator class="w-full">
            <q-item>
              <q-item-section avatar>
                <q-icon
                  size="sm"
                  color="white"
                  class="p-1 mx-2 shadow-lg ring-1 ring-white/10 rounded-lg"
                >
                  <IconUserSquareRounded color="white" />
                </q-icon>
              </q-item-section>
              <q-item-section
                class="font-bold pointer-events-none block m-auto"
              >
                <q-chip
                  flat
                  square
                  color="white"
                  style="border-radius: 8px"
                  class="shadow-12 ring-1 ring-inset ring-white/30 bg-transparent text-white"
                >
                  Account user</q-chip
                >
              </q-item-section>
            </q-item>
          </q-list>
        </template>

        <q-list
          v-if="userProfile"
          dense
          bordered
          dark
          class="grid grid-cols-2 gap-2 p-4 mt-2 rounded-lg"
        >
          <q-item
            v-for="([, [key, val]], i) in Object.entries(userProfile)"
            :key="i"
            v-ripple
            clickable
            class="rounded-lg"
            :class="i === 0 ? 'bg-white/10' : 'bg-transparent'"
          >
            <q-item-section class="text-left inline-block py-2">
              <q-item-label
                class="text-white font-bold pointer-events-none text-capitalize"
              >
                {{ key }}</q-item-label
              >
              <p
                v-if="key !== 'status'"
                class="m-0 text-gray-400 font-semibold normal-case text-ellipsis overflow-hidden text-nowrap"
                :class="{ 'indent-2 flex': key === 'country' }"
              >
                <img
                  v-if="key === 'country'"
                  :src="`../src/assets/flags/${val}.png`"
                  style="height: 20px"
                  class="shadow-lg"
                />
                {{
                  key === "country"
                    ? capitalizeText(val).slice(0, 3)
                    : capitalizeText(val)
                }}
              </p>
              <q-btn v-else :color="val ? 'teal' : 'red'" size="xs" glossy>
                {{ val ? "Active" : "Ban" }}
                <q-badge
                  :color="val ? 'teal' : 'red'"
                  floating
                  transparent
                  class="font-semibold"
                >
                  <component
                    :is="val ? IconUserCheck : IconUserCancel"
                    size="10px"
                  />
                </q-badge>
              </q-btn>
            </q-item-section>
          </q-item>
        </q-list>
      </q-expansion-item>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/Auth-store";
import { storeToRefs } from "pinia";
import { computed } from "vue";
import {
  IconUserSquareRounded,
  IconUserCancel,
  IconUserCheck,
} from "@tabler/icons-vue";
import SparklesUser from "@/components/SparcklesUser.vue";

const authStore = useAuthStore();
const { userAccount } = storeToRefs(authStore);

withDefaults(
  defineProps<{
    headerTitle?: string;
    defaultOpened?: boolean;
  }>(),
  { headerTitle: "Profile", defaultOpened: false }
);

defineSlots<{
  actions: () => any;
}>();

const userProfile = computed(() => {
  if (!userAccount.value) return [];
  const account = (({ country, email, name, phone, server, status }) => ({
    country,
    email,
    name,
    phone,
    server,
    status,
  }))(userAccount.value);

  return Object.entries(account);
});

const capitalizeText = (text: any) =>
  text[0].toUpperCase() + text.substring(1).toLowerCase();
</script>

<style scoped lang="scss">
.font-slackey {
  @include fontSlackey;
  font-size: 3em;
}
</style>
