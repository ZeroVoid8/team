import { storeToRefs } from "pinia";
import { ProtectedRoles } from "@/interfaces/Roles";
import { useAuthStore } from "@/stores/Auth-store";
import { Router } from "vue-router";

export const useRouteGuard = (router: Router): void => {
  const authStore = useAuthStore();
  const { userAccount } = storeToRefs(authStore);
  if (userAccount.value) {
    const { [userAccount.value.user_role]: route } = ProtectedRoles;
    router.push({ path: route });
  }
};
