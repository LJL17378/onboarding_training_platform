<template>
    <div class="h-screen bg-gray-100 flex overflow-hidden">
      <!-- 左侧信息栏 -->
      <div class="hidden lg:flex lg:flex-col lg:w-1/2 bg-sdu-red text-white p-12 justify-between overflow-y-auto">
        <div>
          <div class="h-20 w-20 bg-white rounded-full p-2">
            <img class="w-[100%] h-auto" src="../assets/sdu-ol.png" alt="学线logo" />
          </div>
          <h1 class="text-4xl font-bold mt-8 mb-4">学生在线2024</h1>
          <h2 class="text-2xl mb-6">前端作业提交系统</h2>
          <p class="text-lg">欢迎注册我们的在线作业提交平台。注册后你可以方便地提交作业、查看作业进度。</p>
        </div>
        <div class="text-sm">
          © 2024 学生在线 保留所有权利
        </div>
      </div>
  
      <!-- 右侧注册表单 -->
      <div class="w-full lg:w-5/6 flex items-center justify-center p-8 overflow-y-auto">
        <div class="max-w-md w-full space-y-8 mx-auto">
          <div>
            <img class="mx-auto h-16 w-auto lg:hidden" src="../assets/sdu-ol.png" alt="学线logo" />
            <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
              创建新账号
            </h2>
          </div>
          <form class="mt-8 space-y-6" @submit.prevent="handleRegister">
            <div class="rounded-md shadow-sm -space-y-px">
              <div>
                <label for="username" class="sr-only">姓名</label>
                <input id="username" name="username" type="text" required
                  class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
                  placeholder="姓名" v-model="username" />
              </div>
              <div>
                <label for="studentId" class="sr-only">学号</label>
                <input id="studentId" name="studentId" type="text" required
                  class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
                  placeholder="学号" v-model="sid" />
              </div>
              <div>
                <label for="qq" class="sr-only">QQ</label>
                <input id="qq" name="qq" type="text" required
                  class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
                  placeholder="QQ" v-model="qq" />
              </div>
              <div>
                <label for="info" class="sr-only">个人信息</label>
                <input id="info" name="info" type="text" required
                  class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
                  placeholder="学院班级等个人信息（20字以内）" v-model="info" />
              </div>
              <div>
                <label for="password" class="sr-only">密码</label>
                <input id="password" name="password" type="password" required
                  class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
                  placeholder="密码" v-model="password" />
              </div>
              <div>
                <label for="confirmPassword" class="sr-only">确认密码</label>
                <input id="confirmPassword" name="confirmPassword" type="password" required
                  class="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-sdu-red focus:border-sdu-red focus:z-10 sm:text-sm"
                  placeholder="确认密码" v-model="confirmPassword" />
              </div>
            </div>
  
            <div>
              <button type="submit"
                class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-sdu-red hover:bg-sdu-red-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sdu-red transition duration-150 ease-in-out">
                注册
              </button>
            </div>
          </form>
          <div class="text-center">
            <button @click="handleLogin"
              class="font-medium text-sdu-red hover:text-sdu-red-dark focus:outline-none focus:underline transition duration-150 ease-in-out">
              已有账号？立即登录
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router';
  import axios from 'axios';
  import { LOGON } from '@/constant/api';
  
  const router = useRouter()
  const username = ref('')
  const sid = ref('')
  const qq = ref('')
  const info = ref('')
  const password = ref('')
  const confirmPassword = ref('')
  
  const handleRegister = () => {
    // 处理注册逻辑
    if (password.value !== confirmPassword.value) {
      console.error('Passwords do not match')
      alert("两次输入密码不匹配")
      return
    }
    axios({
      method:'post',
      url:LOGON,
      data:{
        sid:sid.value,
        username:username.value,
        qq:qq.value,
        password:password.value,
        info:info.value
      }
    }).then(res => {
      console.log(res)
      if(res.data.code == 200){
        alert("注册成功")
        router.push("/Login")
      }else{
        alert(res.data.msg)
      }
    })
  }
  
  const handleLogin = () => {
    router.push('/Login')
  }
  </script>