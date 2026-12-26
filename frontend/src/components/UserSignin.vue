<template>
  <q-card class="z-10 bg-transparent no-shadow">
    <q-form
      @submit.prevent="signinAuth"
      class="w-[260px] flex justify-items-start column bg-transparent"
    >
    <div class="inline-block bg-transparent rounded-md shadow-xl">
        <div
          class="flex flex-center column gap-y-6 px-8 py-10 shadow-xl relative group rounded-lg bg-transparent ring-1 ring-inset ring-white/10"
        >
        <component :is="components" />

          <div
            class="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
          ></div>

          <div
            class="absolute bottom-0 left-[2%] right-[2%] h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent"
          ></div>
        </div>
      </div>
      <!-- <div
        class="px-6 py-8 backdrop-blur-xs bg-white/3 rounded-xl shadow-2xl shadow-indigo-500/30 flex flex-center column gap-y-6 ring-1 ring-white/30"
      >
        <component :is="components" />
      </div> -->
      <q-card-actions align="center" class="mt-6 bg-transparent">
        <button
          type="submit"
          class="bg-black/5 ring-1 ring-inset ring-white/10 relative inline-block font-semibold leading-6 text-white no-underline cursor-pointer group rounded-xl shadow-lg shadow-cyan-700/10 focus:outline-none focus:ring-1 hover:border-transparent hover:bg-white/[0.01] transition-all duration-300 hover:shadow-lg hover:shadow-cyan-700/20"
        >
          <span class="absolute inset-0 overflow-hidden rounded-xl"
            ><span
              class="absolute inset-0 rounded-xl bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(99,102,241,0.6)_0%,rgba(99,102,241,0)_75%)] opacity-0 transition-opacity duration-500 "
            >
            </span>
          </span>
          <div
            class="relative z-10 flex items-center px-4 py-2 space-x-2 rounded-xl"
          >
            <span>Get started</span>
          </div>
          <span
            class="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-indigo-400/0 via-gray-400/90 to-emerald-400/0 transition-opacity duration-500"
          ></span>
        </button>
      </q-card-actions>
    </q-form>
  </q-card>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/Auth-store";
import { useQuasarForm } from "@/composables/useQuasarForm";
import { SIGNIN_MODEL } from "@/dataDriven/models/authModel";
import { signinSchema } from "@/validations/userSchema";
import { type TSignin } from "@/interfaces/Signin";
const authStore = useAuthStore();

const { Signin } = authStore;

// const userProfile = ref({
//   email: 'daniel@gmail.com',
//   password: 'D@ni3lortiz',
//   PROP:2
// });

const { components, handleSubmit, values } = useQuasarForm<TSignin>({
  dataDriven: SIGNIN_MODEL,
  validationSchema: signinSchema,
});

const signinAuth = handleSubmit(() => Signin(values));
</script>

<style lang="scss">
.font-slackey {
  @include fontSlackey;
  font-size: 4em;
  top: -110px;
}

fieldset .q-field__bottom--stale {
  position: absolute;
  inset: auto 0 0 0;
  transform: translateY(100%);
}
</style>
