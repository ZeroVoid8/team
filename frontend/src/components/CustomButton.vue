<template>
  <q-btn
    type="submit"
    :form="props.form"
    class="bg-black/10 ring-1 ring-inset ring-white/10 relative inline-block font-semibold leading-6 text-white no-underline cursor-pointer group rounded-xl shadow-zinc-900 shadow-2xl"
  >
    <span class="absolute inset-0 overflow-hidden rounded-xl"
      ><span
        class="absolute inset-0 rounded-xl bg-[image:radial-gradient(75%_100%_at_50%_0%,rgba(99,102,241,0.6)_0%,rgba(99,102,241,0)_75%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      >
      </span>
    </span>
    <div class="relative z-10 flex items-center px-4 py-2 space-x-2 rounded-xl">
      <span>{{ props.label }}</span>
    </div>
    <span
      class="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-indigo-400/0 via-gray-400/90 to-emerald-400/0 transition-opacity duration-500 group-hover:opacity-40"
    ></span>
  </q-btn>
</template>

<script setup lang="ts">
const props = defineProps<{
  label?: string;
  form?: string;
}>();
</script>
