import { createRouter, createWebHistory } from 'vue-router';
import AssetPage from '../pages/AssetPage.vue';

const routes = [
  {
    path: '/',
    name: 'Assets',
    component: AssetPage,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
