import '../css/app.css';

import { PiniaColada } from '@pinia/colada';
import { createPinia } from 'pinia';
import { createApp } from 'vue';
import App from './App.vue';
import { initializeTheme } from './composables/useAppearance';
import { router } from './router';

const pinia = createPinia();
const app = createApp(App);

app.use(pinia);
app.use(PiniaColada);
app.use(router);

app.mount('#app');

initializeTheme();
