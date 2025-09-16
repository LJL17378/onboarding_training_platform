import "@/assets/output.css"

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import axios from 'axios'

// 预览组件以及样式
import VMdPreview from '@kangc/v-md-editor/lib/preview';
import '@kangc/v-md-editor/lib/style/preview.css';
// VuePress主题以及样式（这里也可以选择github主题）
import vuepressTheme from '@kangc/v-md-editor/lib/theme/vuepress.js';
import '@kangc/v-md-editor/lib/theme/style/vuepress.css';

// Prism
import Prism from 'prismjs';
// 代码高亮
import 'prismjs/components/prism-json';
// 选择使用主题
VMdPreview.use(vuepressTheme, {
  Prism,
});

axios.defaults.baseURL = "http://202.194.15.179:8001"
// 添加请求拦截器
axios.interceptors.request.use(function (config) {
  // 如果有Authorization,就在请求头上加入
  if (window.localStorage.getItem('token_for_sdu_ol')) {
    config.headers['Authorization'] = "Bearer " + window.localStorage.getItem('token_for_sdu_ol');
  }
  return config;
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error);
});

const app = createApp(App)

app.use(router)
app.use(VMdPreview);
app.mount('#app')
