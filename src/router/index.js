import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue'), meta: { title: '首页' } },
  { path: '/category/:categoryId?', name: 'category', component: () => import('../views/CategoryView.vue'), meta: { title: '分类' } },
  { path: '/merchant/:id', name: 'merchant-detail', component: () => import('../views/MerchantDetailView.vue'), meta: { title: '商家详情' } },
  { path: '/cart', name: 'cart', component: () => import('../views/CartView.vue'), meta: { title: '购物车' } },
  { path: '/checkout', name: 'checkout', component: () => import('../views/CheckoutView.vue'), meta: { title: '确认订单' } },
  { path: '/orders', name: 'orders', component: () => import('../views/OrdersView.vue'), meta: { title: '订单' } },
  { path: '/orders/:id', name: 'order-detail', component: () => import('../views/OrderDetailView.vue'), meta: { title: '订单详情' } },
  { path: '/profile', name: 'profile', component: () => import('../views/ProfileView.vue'), meta: { title: '个人中心' } },
  { path: '/profile/settings', name: 'profile-settings', component: () => import('../views/ProfileSettingsView.vue'), meta: { title: '个人资料' } },
  { path: '/addresses', name: 'addresses', component: () => import('../views/AddressView.vue'), meta: { title: '地址管理' } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = `${to.meta.title || '美团点评'} - 美团点评生活商城`
})
