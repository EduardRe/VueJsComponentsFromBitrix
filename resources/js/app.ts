import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { usePropsDataStore } from '@/stores/propsData.ts';
import '../css/style.css'
import App from '../App.vue'


const app = createApp(App);
const pinia = createPinia();
app.use(pinia)

const store = usePropsDataStore()
store.setProps(window.vite_vue_js_props ?? [])

delete window.vite_vue_js_props
document.querySelector('script.vite_vue_js_props')?.remove();

app.mount('#app')
