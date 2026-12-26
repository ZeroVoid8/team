<script setup>
// import { ref, onMounted } from 'vue';
// import { io } from 'socket.io-client';

// const socket = io(); // No necesitas URL porque usamos el proxy
// const log = ref([]);
// const nuevoMensaje = ref("");

// onMounted(() => {
//   socket.on('mensaje-desde-servidor', (data) => {
//     log.value.push(data);
//   });
// });

// const enviar = () => {
//   socket.emit('mensaje-desde-cliente', nuevoMensaje.value);
//   nuevoMensaje.value = "";
// };
</script>

<template>
  <!-- <div>
    <h2>Chat en Tiempo Real</h2>
    <input v-model="nuevoMensaje" @keyup.enter="enviar" placeholder="Escribe algo..." />
    <button @click="enviar">Enviar</button>
    
    <ul>
      <li v-for="(msg, i) in log" :key="i">{{ msg }}</li>
    </ul>
  </div> -->
  <router-view />
</template>


<style lang="scss">
:root {
  --popper-theme-background-color: #ffffff;
  --popper-theme-background-color-hover: #ffffff;
  --popper-theme-text-color: #ffffff;
  --popper-theme-border-width: 0px;
  --popper-theme-border-style: solid;
  --popper-theme-border-radius: 6px;
  --popper-theme-padding: 8px;
  --popper-theme-box-shadow: 0 6px 30px -6px rgba(0, 0, 0, 0.25);
}
</style>