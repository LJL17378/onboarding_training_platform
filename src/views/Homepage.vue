<template>
  <div class="min-h-screen bg-gray-100 flex">
    <!-- 左侧菜单 -->
    <div class="w-64 bg-sdu-red text-white flex flex-col">
      <!-- 用户信息 -->
      <div class="ml-3 mt-3 mb-3 h-20 w-20 bg-white rounded-full p-2">
        <img class="w-[100%] h-auto" src="../assets/sdu-ol.png" alt="学线logo" />
      </div>
      <div class="p-4 bg-sdu-red-dark">
        <h2 class="text-lg font-semibold">{{ name }}</h2>
        <p class="text-sm">学号: {{ studentId }}</p>
      </div>

      <!-- 菜单项 -->
      <nav class="flex-1 pt-4 te">
        <div @click="zzy()" class="block py-2 px-4 hover:bg-sdu-red-light transition duration-150 ease-in-out">
          篠原春奈OvO的第一次作业
        </div>
        <router-link v-for="(item, index) in tasks" :key="index" :to="item.route"
          class="block py-2 px-4 hover:bg-sdu-red-light transition duration-150 ease-in-out"
          :class="{ 'bg-sdu-red-dark': $route.fullPath === item.route }">
          {{ item.tname }}
        </router-link>
        <div @click="toMyInfo()" class="block py-2 px-4 hover:bg-sdu-red-light transition duration-150 ease-in-out" :class="{ 'bg-sdu-red-dark': $route.path === '/MyInfo' }">
          我的
        </div>
        <div @click="ShowPostTask(0)" v-if="isAdmin"
          class="block py-2 px-4 hover:bg-sdu-red-light transition duration-150 ease-in-out">
          发布培训任务
        </div>
        <div @click="ToUserManage()" v-if="isAdmin"
          class="block py-2 px-4 hover:bg-sdu-red-light transition duration-150 ease-in-out" :class="{ 'bg-sdu-red-dark': $route.path === '/UserManage' }">
          人员管理
        </div>
      </nav>

      <!-- 退出登录 -->
      <button @click="logout"
        class="py-2 px-4 bg-sdu-red-dark hover:bg-sdu-red-darker text-white transition duration-150 ease-in-out">
        退出登录
      </button>
    </div>

    <!-- 右侧内容区 -->
    <div class="flex-1 overflow-hidden">
      <div class="p-6 h-full overflow-y-auto">
        <router-view></router-view>
      </div>
    </div>
  </div>

  <div v-if="isPostTaskShow" @click="ClosePostTask()"
    class="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center">
    <div @click.stop="" class="bg-white p-6 rounded-lg shadow-lg w-96 z-50">
      <h2 class="text-lg font-semibold mb-4">培训任务</h2>
      <form class="mt-8 space-y-6" @submit.prevent="postTask()">
        <div class="rounded-md shadow-sm -space-y-px">
          <div>
            <label for="tname" class="sr-only">任务名称</label>
            <input id="tname" name="tname" type="text" required
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
              placeholder="任务名称" v-model="tname" />
          </div>
          <div>
            <label for="content" class="sr-only">任务内容</label>
            <textarea id="content" name="content" type="text" required
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm h-40"
              placeholder="任务内容" v-model="content"></textarea>
          </div>
          <div>
            <label for="ddl" class="sr-only">截止日期</label>
            <input id="ddl" name="ddl" type="text" required
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
              placeholder="截止日期" v-model="ddl" />
          </div>
        </div>

        <div>
          <button type="submit"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-sdu-red hover:bg-sdu-red-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sdu-red transition duration-150 ease-in-out">
            发布
          </button>
        </div>
      </form>
      <button @click="ClosePostTask()"
        class="mt-4 px-4 py-2 bg-sdu-red text-white rounded hover:bg-sdu-red-light">关闭</button>
    </div>
  </div>

  <div v-if="isSubmitShow" @click="CloseSubmit()"
    class="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center">
    <div @click.stop="" class="bg-white p-6 rounded-lg shadow-lg w-96 z-50">
      <h2 class="text-lg font-semibold mb-4">提交作业</h2>
      <form class="mt-8 space-y-6" @submit.prevent="submitHomework()">
        <div class="rounded-md shadow-sm -space-y-px">
          <div>
            <label for="" class="sr-only">标题</label>
            <input id="title" name="title" type="text" required
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
              placeholder="标题" v-model="title" />
          </div>

          <div>
            <label for="description" class="sr-only">介绍</label>
            <textarea id="description" name="description" type="text" required
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm h-40"
              placeholder="介绍（支持Markdown）" v-model="description"></textarea>
          </div>

          <div>
            <label for="note" class="sr-only">备注</label>
            <input id="note" name="note" type="text"
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
              placeholder="备注（可选）" v-model="note" />
          </div>

          <div style="display: none;">
            <label for="ddl" class="sr-only">文件夹</label>
            <input id="fileInput" name="files" type="file" webkitdirectory
              class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
              ref="selectFiles" placeholder="文件夹" />
          </div>

          <div>
            <button
              class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-sdu-red hover:bg-sdu-red-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sdu-red transition duration-150 ease-in-out"
              @click="goFile()">
              上传作业文件夹（不超过20MB）
            </button>
          </div>
        </div>

        <div>
          <button type="submit"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-sdu-red hover:bg-sdu-red-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sdu-red transition duration-150 ease-in-out">
            提交
          </button>
        </div>
      </form>
      <button @click="CloseSubmit()"
        class="mt-4 px-4 py-2 bg-sdu-red text-white rounded hover:bg-sdu-red-light">关闭</button>
    </div>
  </div>

  <div v-if="isModalOpen" @click="closeModal()"
    class="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center">
    <div @click.stop class="bg-white p-6 rounded-lg shadow-lg z-50 w-[50vw]">
      <h2 class="text-2xl font-semibold mb-4 text-sdu-red">{{ htitle }}</h2>
      <v-md-preview :text="desc" class="max-h-[80vh] overflow-y-auto"></v-md-preview>
      <div class="flex justify-between items-center mt-4">
        <button @click="toHomework()"
          class="px-4 py-2 bg-sdu-red text-white rounded hover:bg-sdu-red-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sdu-red transition duration-150 ease-in-out">
          查看作业
        </button>
        <button @click="closeModal()"
          class="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition duration-150 ease-in-out">
          关闭
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { provide, ref, toRefs } from 'vue'
import { useRouter } from 'vue-router'
import { onMounted } from 'vue';
import axios from 'axios';
import { POST_TASKS, UPDATE_TASKS, GET_ALL_TASKS } from '@/constant/api';

const router = useRouter()

const isAdmin = ref(false)

let tid = 0


const name = ref('')
const studentId = ref(0)

const tname = ref('')
const content = ref('')
const ddl = ref('')
const title = ref('')
const selectFiles = ref(null)
const isSubmitShow = ref(false)

const description = ref('')
const note = ref('')

const isModalOpen = ref(false)

const ToUserManage = () => {
  router.push('/UserManage')
}
const closeModal = () => {
  isModalOpen.value = false
}

const openModal = (t, d, h) => {
  htitle.value = t
  desc.value = d
  hid.value = h
  isModalOpen.value = true
}

const toHomework = () => {
  open("http://202.194.15.179:3009/uploads/" + hid.value , "_blank")
}

const toMyInfo = () => {
  router.push('/MyInfo')
}
const hid = ref('')
const htitle = ref('')
const desc = ref('')

const postTask = () => {
  let myUrl
  if (tid == 0) {
    myUrl = POST_TASKS + "/"
  } else {
    myUrl = UPDATE_TASKS + "/" + tid
  }
  axios({
    method: 'post',
    url: myUrl,
    data: {
      tname: tname.value,
      content: content.value,
      ddl: ddl.value
    }
  }).then(res => {
    if (res.data.code == 200) {
      ClosePostTask()
      getAllTasks()
    } else {
      alert(res.data.msg)
    }
  })
}

const zzy = () => {
  window.open("/public/zzy/index.html","_blank")
}

const submitHomework = () => {
  const fileInput = document.getElementById('fileInput');
  if (!fileInput) {
    console.error("File input element not found.");
    return;
  }

  const files = fileInput.files;
  if (files.length === 0) {
    return;
  }

  let valid = false;
  const formData = new FormData();
  for (let i = 0; i < files.length; i++) {
    formData.append('files', files[i]);
    let str = files[i].webkitRelativePath || ""

    const parts = str.split('/');
    if(parts[1] === 'index.html')
      valid = true;
    parts[0] = '';
    let newStr = parts.join('/');
    
    formData.append('relative_paths', newStr);
    console.log(newStr)
  }
  console.log(formData.getAll("relative_paths"));
  if(!valid) {
    alert('根目录不存在index.html文件!');
    return;
  }
  
  formData.set('title', title.value)
  formData.set('description', description.value)
  formData.set('tid', tid)
  formData.set('note', note.value)
  axios({
    method: 'post',
    url: 'homeworks/',
    data: formData
  }).then(res => {
    if (res.data.code == 200) {
      alert("你的作业已提交成功，稍后将在列表中展示~")
      CloseSubmit()
    } else {
      alert(res.data.msg)
    }
  })
}


const CloseSubmit = () => {
  tid = 0;
  isSubmitShow.value = false
}
const ShowSubmit = (t) => {
  tid = t;
  isSubmitShow.value = true
}

const isPostTaskShow = ref(false)

const ClosePostTask = () => {
  isPostTaskShow.value = false
  tid = 0
}
const ShowPostTask = (t) => {
  tid = t;
  isPostTaskShow.value = true
  console.log(tid)
}

const goFile = () => {
  selectFiles.value.click()
}

provide('ShowSubmit', ShowSubmit)
provide('openModal', openModal)
provide("ShowPostTask", ShowPostTask)

const tasks = ref([])
provide("tasks", tasks)

function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}
const logout = () => {
  localStorage.removeItem('token_for_sdu_ol')
  localStorage.removeItem('username_for_sdu_ol')
  localStorage.removeItem('sid_for_sdu_ol')
  localStorage.removeItem('role_for_sdu_ol')
  localStorage.removeItem('is_admin_for_sdu_ol')
  console.log('Logging out...')
  router.push('/login')
}

const getAllTasks = () => {
  axios({
    method: 'get',
    url: GET_ALL_TASKS + "/",
  }).then(res => {
    console.log(res)
    if (res.data.code == 200) {
      let tasksa = res.data.data
      for (let i = 0; i < tasksa.length; i++) {
        tasksa[i].route = '/homework' + '?tid=' + tasksa[i].tid + '&index=' + i
      }
      tasks.value = tasksa
    } else {
      alert(res.data.msg)
    }
  })
}

onMounted(() => {
  if (!localStorage.getItem('token_for_sdu_ol')) {
    router.push('/Login')
  } else {
    name.value = localStorage.getItem("username_for_sdu_ol")
    studentId.value = localStorage.getItem("sid_for_sdu_ol")
    isAdmin.value = localStorage.getItem("is_admin_for_sdu_ol") == "true"
    console.log(isAdmin.value)
    getAllTasks()
    router.push('/MyInfo')
  }
})
</script>

<style scoped>
:deep(.vuepress-markdown-body){
    background-color: inherit;
}
</style>