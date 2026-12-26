// src/router/index.js

import {
  createRouter,
  createWebHistory,
} from 'vue-router';

import routes from './routes';

const router = createRouter({
  history: createWebHistory(), // O 'createWebHashHistory()' dependiendo de tu configuración
  routes,
});

export default router;

