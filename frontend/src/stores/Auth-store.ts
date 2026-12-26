import { defineStore } from "pinia";
import { useFetchHandler } from "@/composables/useFetchHandler";
// import { useRouteGuard } from '@/composables/useRouteGuard';
import { IUserAccount } from "@/interfaces/Auth";
import { TSignin } from "@/interfaces/Signin";
import { Token, User } from "@/interfaces/User";
import { computed, ref } from "vue";
// import { useRouter } from 'vue-router';

export const useAuthStore = defineStore("authStore", () => {
  const user = ref<User | null | undefined>(null);
  const token = computed<Token | undefined>(() => user.value?.success.jwt);

  //Getters
  const userAccount = computed<IUserAccount | undefined>(
    () => user.value?.success?.userAccount
  );

  const Signin = async (userProfile: TSignin): Promise<void> => {
    const { value } = await useFetchHandler<User, TSignin>()(
      {
        useCache: true,
      },
      {
        fetchOpts: { pathName: "user", pathValue: "signin", body: userProfile },
      },
      "notToast"
    );
    // console.log(resp)
    console.log("🚀 ~ SignIn ~ error:", value?.error);
    console.log("🚀 ~ SignIn ~ data:", value?.data);
    user.value = value?.data.value;
  };

  return {
    //states
    token,
    //Getters
    userAccount,
    //actions
    Signin,
  };
});
