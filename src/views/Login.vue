<template>
  <div class="h-screen bg-gray-100 flex overflow-hidden">
    <!-- 左侧信息栏 -->
    <div class="hidden lg:flex lg:flex-col lg:w-1/2 bg-sdu-red text-white p-12 justify-between overflow-y-auto">
      <div>
        <div class="h-20 w-20 bg-white  rounded-full p-2">
          <img class="w-[100%] h-auto" src="../assets/sdu-ol.png" alt="学线logo" />
        </div>
        <h1 class="text-4xl font-bold mt-8 mb-4">学生在线2024</h1>
        <h2 class="text-2xl mb-6">前端作业提交系统</h2>
        <p class="text-lg">欢迎使用我们的在线作业提交平台。这里你可以方便地提交作业、查看作业。</p>
      </div>
      <div class="text-sm">
        © 2024 学生在线 保留所有权利
      </div>
    </div>

    <!-- 右侧登录表单 -->
    <div class="w-full lg:w-5/6 flex items-center justify-center p-8 overflow-y-auto">
      <div class="max-w-md w-full space-y-8 mx-auto">
        <div>
          <img class="mx-auto h-16 w-auto lg:hidden" src="../assets/sdu-ol.png" alt="学线logo" />
          <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
            登录
          </h2>
        </div>
        <form class="mt-8 space-y-6" @submit.prevent="handleLogin">
          <div class="rounded-md shadow-sm -space-y-px">
            <div>
              <label for="sid" class="sr-only">学号</label>
              <input id="sid" name="sid" type="text" required
                class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
                placeholder="学号" v-model="sid" />
            </div>
            <div>
              <label for="password" class="sr-only">密码</label>
              <input id="password" name="password" type="password" required
                class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
                placeholder="密码" v-model="password" />
            </div>
          </div>

          <div>
            <button type="submit"
              class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-sdu-red hover:bg-sdu-red-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sdu-red transition duration-150 ease-in-out">
              登录
            </button>
          </div>
        </form>
        <div class="text-center">
          <button @click="handleRegister"
            class="font-medium text-sdu-red hover:text-sdu-red-dark focus:outline-none focus:underline transition duration-150 ease-in-out">
            注册新账号
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios';
import { LOGIN } from '@/constant/api';
const router = useRouter()

const sid = ref('')
const password = ref('')

const handleLogin = () => {
  console.log('Login attempt', { sid: sid.value, password: password.value })
  axios({
    method: 'post',
    url: LOGIN,
    data: {
      sid: sid.value,
      password: password.value
    }
  }).then(res => {
    console.log(res)
    if (res.data.code == 200) {
      localStorage.setItem('token_for_sdu_ol', res.data.data.token)
      localStorage.setItem('username_for_sdu_ol', res.data.data.username)
      localStorage.setItem('sid_for_sdu_ol', res.data.data.sid)
      localStorage.setItem('role_for_sdu_ol', res.data.data.role_id)
      localStorage.setItem('is_admin_for_sdu_ol', res.data.data.role_id == 2)
      router.push('/')
    }else{
      alert(res.data.msg)
    }
  }
  )
}

const handleRegister = () => {
  router.push('/Logon')
}
</script>