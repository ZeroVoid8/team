import { defineStore } from 'pinia';
import { IUserAccount } from '@/interfaces/Auth';
import { ref } from 'vue';

export const useAdminStore = defineStore('adminStore', () => {
  const allAdms = ref<IUserAccount[] | null>(null);

  return {
    //states
    allAdms,
  };
});
