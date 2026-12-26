<template>
  <q-page
    class="min-h-screen p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 grid-rows-1 justify-items-center gap-x-4 "
  >
    <adm-profile />
    <players-attending />
    <all-teams />
  </q-page>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/Auth-store";
import { usePlayersStore } from "@/stores/Players-store";
import { useTeamStore } from "@/stores/Team-store";
import { onMounted } from "vue";
import AdmProfile from "@/components/AdmProfile.vue";
import PlayersAttending from "@/components/PlayersAttending.vue";
import AllTeams from "@/components/AllTeams.vue";

const { Signin } = useAuthStore();
const { getAllPlayersAttendance } = usePlayersStore();
const { getAllTeams } = useTeamStore();

onMounted(async () => {
  await Signin({ email: "admin@gmail.com", password: "D@ni3lortiz" });
  await getAllPlayersAttendance({ server: "MASTER" });
  await getAllTeams({ server: "MASTER" });
});
</script>
