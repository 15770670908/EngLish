import '@/assets/base.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import zhCn from 'element-plus/es/locale/lang/zh-cn' // 引入 Element Plus 的中文语言包
import  focusPlugin   from "@/directives/focus.ts";
import App from './App.vue'
import router from './router'

const app = createApp(App)  // 创建 Vue 应用实例
const pinia = createPinia() // 创建 Pinia 实例
pinia.use(piniaPluginPersistedstate) // 使用 Pinia 插件，启用状态持久化功能
app.use(pinia) // 将 Pinia 实例注册到 Vue 应用中，使其在组件中可用
app.use(ElementPlus, { locale: zhCn }) // 将 Element Plus UI 库注册到 Vue 应用中，并设置默认语言为中文
app.use(router)  // 将 Vue Router 实例注册到 Vue 应用中，使其在组件中可用
app.use(focusPlugin)
app.mount('#app') // 将 Vue 应用挂载到具有 id "app" 的 DOM 元素上，开始渲染应用界面
