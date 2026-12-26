import { defineStore } from 'pinia';
import { Servers } from '@/interfaces/Servers';
import { ref } from 'vue';

export const useServersStore = defineStore('serversStore', () => {
  const allServers = ref<Servers[]>([]);
  const server = ref<string>('');

  return {
    //states
    allServers,
    server,
  };
});
