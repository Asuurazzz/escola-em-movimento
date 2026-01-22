import {
    createRouter,
    createWebHistory,
    type RouteRecordRaw,
} from 'vue-router';

declare module 'vue-router' {
    interface RouteMeta {
        requiresAuth?: boolean;
        requiresVerification?: boolean;
        guestOnly?: boolean;
        notVerifiedOnly?: boolean;
    }
}

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        component: () => import('@/pages/Welcome.vue'),
    },
];

export const router = createRouter({
    history: createWebHistory(),
    routes,
});