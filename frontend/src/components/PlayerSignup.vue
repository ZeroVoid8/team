<template>
  <div
    class="bg-transparent ring-1 ring-inset ring-white/10 rounded-lg shadow-xl shadow-indigo-500/10"
  >
    <q-stepper
      v-model="step"
      ref="stepper"
      alternative-labels
      animated
      dark
      active-color="white"
      done-color="teal-13"
      class="bg-transparent max-w-[500px] min-w-96 no-shadow"
    >
      <q-step
        :name="1"
        title="Auth"
        icon="shield_person"
        class="bg-transparent"
        :done="step > 1"
      >
        <div class="flex flex-center column gap-y-2 bg-transparent">
          <otp-input
            input-classes="w-14 h-14 m-4 text-xl rounded-lg border border-gray-300 text-center bg-black/10 shadow-2xl shadow-indigo-500/50"
            inputType="letter-numeric"
            :num-inputs="4"
            v-model:value="otpCode"
            :should-auto-focus="true"
            :should-focus-order="true"
            :placeholder="['*', '*', '*', '*']"
            @on-complete="handleOnComplete"
          >
            <template #separator>
              <span class="bg-red">-</span>
            </template>
          </otp-input>

          <q-chip dense class="bg-transparent">
            <div
              class="grid grid-cols-1 content-end font-light font-sans text-orange-400 pointer-events-none text-caption"
            >
              Code supplied by the administrator
            </div>
          </q-chip>
        </div>
      </q-step>

      <q-step
        :name="2"
        title="User"
        icon="account_box"
        :done="step > 2"
        class="overflow-hidden"
      >
        {{ otpCode }}

        <q-form
          id="form2"
          class="grid grid-cols-[230px_200px] gap-y-6 gap-x-2 justify-center"
          @submit.prevent="createPlayerUserDispatch"
        >
          <component :is="playerUserAccounComponents" />
          <transition name="scale">
            <div
              v-show="modelsPlayerUserAccount.password"
              class="text-white font-sans font-medium text-xs col-span-1 col-start-2"
            >
              <span> Password security:</span>
              {{ passwordSecurity }}

              <password-meter
                @score="onScore"
                :password="modelsPlayerUserAccount.password"
              />
            </div>
          </transition>
        </q-form>
      </q-step>

      <q-step :name="3" title="Player" icon="assignment" :done="step > 3">
        <q-form
          @submit.prevent="createPlayerAccountDispatch"
          id="form3"
          class="grid grid-cols-[300px] gap-6 justify-center bg-transparent"
        >
          <component :is="playerAccounComponents" />
        </q-form>
      </q-step>
      <template #navigation>
        <q-separator dark />
        <q-stepper-navigation>
          <div class="pt-4 gap-x-4">
            <custom-button
              v-if="step > 1 && step < 4"
              :label="step === 3 ? 'Finish' : 'Continue'"
              :form="formId"
              :disabled="nextStepDisabled"
            />
            <q-btn
              v-if="step > 2 && step < 4"
              flat
              color="white"
              @click="goToPreviousStep"
              label="Back"
              class="ml-4 normal-case font-bold"
            />
          </div>
        </q-stepper-navigation>
      </template>
    </q-stepper>
  </div>
</template>

<script setup lang="ts">
import { useQuasarForm } from "@/composables/useQuasarForm";
import { computed, shallowRef, ref } from "vue";
import { QStepper } from "quasar";
import {
  PLAYER_USER_ACCOUNT_MODEL,
  PLAYER_ACCOUNT_MODEL,
} from "@/dataDriven/models/playerModel";
import type {
  ICreatePlayerUserAccount,
  ICreatePlayerAccount,
} from "@/interfaces/Players";
import type { IPasswordMeter } from "@/interfaces/Auth";
import {
  createPlayerUserSchema,
  createPlayerSchema,
} from "@/validations/playerSchema";
import PasswordMeter from "vue-simple-password-meter";
import CustomButton from "./CustomButton.vue";
import OtpInput from "vue3-otp-input";

// Stepper
const step = shallowRef<number>(3); //1
const stepper = ref<QStepper>();
const formId = computed<string>(
  () => `form${[1, 2, 3].includes(step.value) ? step.value : ""}`
);

const goToNextStep = (): void => stepper.value?.next();
const goToPreviousStep = (): void => stepper.value?.previous();
const nextStepDisabled = ref<boolean>(true);

// OTP Input.
const otpCode = ref<string>("");
const clearOtp = (): string => (otpCode.value = "");
const simulateStateFetch = ref(false);

const handleOnComplete = (): void => {
  console.log("OTP completed and fetching active:", otpCode.value);
  simulateStateFetch.value = simulateStateFetch.value ? true : false;
  nextStepDisabled.value = false;
  goToNextStep();
  clearOtp();
  // Hacer peticion
  //Si es success goToNextStep(); pasar de panel
  // si es error, limpiar opt y notificar error.. Añadir delimiter en la api para este endpointº
};

// Create player user account.
// const CreatePlayerUserAccount = ref<ICreatePlayerUserAccount>({
//   name: "daniel",
//   phone: "573225856122",
//   country: "Colombia",
//   email: "daniel@gmail.com",
//   password: "D@n!elortiz128",
//   server: "Masterx Mu",
// });

const {
  components: playerUserAccounComponents,
  values: modelsPlayerUserAccount,
  handleSubmit: playerUserAccountSubmit,
  // resetForm: resetePlayerUserAccountForm
} = useQuasarForm<ICreatePlayerUserAccount>({
  dataDriven: PLAYER_USER_ACCOUNT_MODEL,
  validationSchema: createPlayerUserSchema,
  // initialValues: CreatePlayerUserAccount.value,
  //setfieldClass: 'w-[190px]',
});

// Create player account. (the first character)
// const createPlayerAccount = ref<ICreatePlayerAccount>({
//   nick: "NotORioUs",
//   ctr: "Blade Master",
// });
const {
  components: playerAccounComponents,
  handleSubmit: playerAccountSubmit,
  //*resetForm: resetPlayerAccountForm
} = useQuasarForm<ICreatePlayerAccount>({
  dataDriven: PLAYER_ACCOUNT_MODEL,
  validationSchema: createPlayerSchema,
  // initialValues: createPlayerAccount.value,
  // setfieldClass: "w-[140px]",
});

const createPlayerUserDispatch = playerUserAccountSubmit(
  (onSuccess) => {
    if (onSuccess) {
      goToNextStep();
    }
  },
  ({ errors }) => {
    console.log("🚀 ~ errors:", errors);
  }
);

const createPlayerAccountDispatch = playerAccountSubmit(
  (onSuccess) => {
    if (onSuccess) {
      step.value = 4;
      goToNextStep();
    }
    // fetch para Crear
    //si es sucess devuelve al step 1 y limpia los formularios
    //Si es error devuelve al step 1 con todos los datos anteriores.
  },
  ({ errors }) => {
    console.log("🚀 ~ errors:", errors);
  }
);

// Password metter
const strength = shallowRef<keyof IPasswordMeter>("risky");
const passwordSecurity = computed<string>(() => {
  const { [strength.value]: status }: IPasswordMeter = {
    risky: "risky",
    guessable: "guessable",
    weak: "weak",
    safe: "safe",
    secure: "secure",
  };
  return status;
});
const onScore = (payload: {
  strength: keyof IPasswordMeter;
}): keyof IPasswordMeter => (strength.value = payload.strength);
</script>

<style scoped>
/* Animación bounceInRight */
@keyframes bounceInRight {
  0% {
    opacity: 0;
    transform: translateX(1500px);
  }

  60% {
    opacity: 1;
    transform: translateX(-20px);
  }

  80% {
    transform: translateX(10px);
  }

  100% {
    transform: translateX(0);
  }
}

/* Transiciones de entrada/salida */
.scale-enter-active {
  animation: bounceInRight 0.75s both;
}

.scale-leave-active {
  transition: opacity 0.5s ease;
  opacity: 0;
}

.scale-enter {
  opacity: 0;
}
</style>
