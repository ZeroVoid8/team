<template>
  <q-page class="flex flex-center">
    <q-card class="flex flex-center bg-transparent no-shadow">
      <div
        class="w-[300px] p-2 text-center pointer-events-none leading-[50px] font-slackey"
      >
        Manage Team
      </div>
      <q-toolbar class="flex flex-center no-shadow">
        <q-tabs
          v-model="tab"
          align="justify"
          narrow-indicator
          indicator-color="teal-12"
          active-color="teal-12"
          active-class="bg-teal-100/20"
          class="rounded-xl shadow-2xl shadow-teal-500/40 ring-1 ring-white/30"
        >
          <q-tab
            v-for="{ name, label, icon } in tabs"
            :key="name"
            :name="name"
            no-caps
            class="bg-white/5 shadow-md text-white"
          >
            <q-icon
              class="outline-offset-2 outline-1 ring-1 ring-indigo-100/50 p-1 rounded-lg"
              size="sm"
            >
              <component :is="icon" />
              <q-tooltip transition-show="scale" transition-hide="scale">
                {{ label }}
              </q-tooltip>
            </q-icon>
          </q-tab>
        </q-tabs>
      </q-toolbar>
      <q-tab-panels
        v-model="tab"
        animated
        transition-prev="scale"
        transition-next="scale"
        class="bg-transparent"
      >
        <q-tab-panel name="UserSignin" class="overflow-hidden">
          <user-signin />
        </q-tab-panel>

        <q-tab-panel name="PlayerSignup" class="overflow-hidden">
          <player-signup />
        </q-tab-panel>
      </q-tab-panels>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { shallowRef } from 'vue';
import UserSignin from './UserSignin.vue';
import PlayerSignup from './PlayerSignup.vue';
import { IconUserPlus, IconLogin } from '@tabler/icons-vue';

const tab = shallowRef<string>('UserSignin');

const tabs = shallowRef([
  { name: 'UserSignin', label: 'Signin', icon: IconLogin },
  { name: 'PlayerSignup', label: 'Signup', icon: IconUserPlus },
]);
</script>
