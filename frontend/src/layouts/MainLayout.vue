<template>
  <q-layout view="hHh lpR fFf">
    <q-page-container>

      <!-- Fondo principal -->
      <div
        class="fixed inset-0 pointer-events-none
        bg-indigo"
      >
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F266e05dba3864799b4715cf4bfd8aa2a"
          class="h-screen w-screen object-cover object-center
          fixed inset-0
          "
        />
      </div>

      <!-- Grid -->
      <div
        class="fixed inset-0
        bg-[url('https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F8997f779f33b430bb22ca667d1b73ade')]
        bg-[length:35px]
        bg-repeat
        opacity-[0.18]
        pointer-events-none"
      ></div>

      <!-- Overlay oscuro -->
      <div
        class="fixed inset-0
        bg-gradient-to-b
        from-[#090b1a]/50
        via-[#050816]/50
        to-black/60
        pointer-events-none"
      ></div>

      <!-- Glow -->
      <div
        class="fixed inset-0 pointer-events-none
        bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.15),transparent_35%)]"
      ></div>

      <router-view />

    </q-page-container>
  </q-layout>
</template>
