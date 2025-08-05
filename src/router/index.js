import { createRouter, createWebHistory } from 'vue-router';
import Login from '../components/Login.vue';
import SignUp from '../components/SignUp.vue';
import RankingPanel from '../components/RankingPanel.vue';
import AdminPanel from '../components/AdminPanel.vue';
import { auth } from '../firebase';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: Login,
    },
    {
      path: '/signup',
      name: 'signup',
      component: SignUp,
    },
    {
      path: '/rank',
      name: 'rank',
      component: RankingPanel,
      meta: { requiresAuth: true },
    },
    {
      path: '/admin',
      name: 'admin',
      component: AdminPanel,
      meta: { requiresAuth: true, requiresAdmin: true },
    },
  ],
});

router.beforeEach((to, from, next) => {
  const currentUser = auth.currentUser;

  // Redirect authenticated users from login/signup to /rank
  if (currentUser && (to.path === '/' || to.path === '/signup')) {
    next('/rank');
    return;
  }


  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
  const requiresAdmin = to.matched.some((record) => record.meta.requiresAdmin);

  if (requiresAuth && !currentUser) {
    next('/'); // Redirect to login if not authenticated
  } else if (requiresAdmin && currentUser && currentUser.uid !== 'hPuarCBgSdhxdDR6gG5vwITykqB3') {
    // Replace with your actual admin UID
    next('/rank'); // Redirect to ranking if not admin
  } else {
    next();
  }
});

export default router;
