import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Homepage.vue'),
      children: [
        {
          path: '/Homework',
          name: 'homework',
          component: () => import('../views/Homework.vue'),
        },
        {
          path: '/UserManage',
          name: 'user-manage',
          component: () => import('../views/UserManage.vue')
        },
        {
          path: '/MyInfo',
          name: 'my-info',
          component: () => import('../views/MyInfo.vue')
        },
      ]
    },
    {
      path: '/Login',
      name: 'login',
      component: () => import('../views/Login.vue'),
    },
    {
      path: '/Logon',
      name: 'logon',
      component: () => import('../views/Logon.vue')
    },
    {
      path: '/Tip',
      name: 'tip',
      component: () => import('../views/Tip.vue')
    },
  ]
})

export default router
