<template>
  <div class="container mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-sdu-red mb-6">用户管理</h1>

    <div class="overflow-x-auto bg-white shadow-md rounded-lg">
      <table class="min-w-full leading-normal">
        <thead>
          <tr>
            <th
              class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              学号
            </th>
            <th
              class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              姓名
            </th>
            <th
              class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              QQ
            </th>
            <th
              class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              角色
            </th>
            <th
              class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              学院班级信息
            </th>
            <th
              class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              作业
            </th>
            <th
              class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              操作
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.sid">
            <td class="px-5 py-5 border-b border-gray-200 bg-white text-sm">
              {{ user.sid }}
            </td>
            <td class="px-5 py-5 border-b border-gray-200 bg-white text-sm">
              {{ user.username }}
            </td>
            <td class="px-5 py-5 border-b border-gray-200 bg-white text-sm">
              {{ user.qq }}
            </td>
            <td class="px-5 py-5 border-b border-gray-200 bg-white text-sm">
              {{ user.role_id === 1 ? '普通用户' : '管理员' }}
            </td>
            <td class="px-5 py-5 border-b border-gray-200 bg-white text-sm">
              {{ user.info }}
            </td>
            <td class="px-5 py-5 border-b border-gray-200 bg-white text-sm">
              <ul class="list-disc list-inside">
                <li @click="toIndexHtml(homework.hid)" v-for="homework in user.homeworks" :key="homework.hid"
                  class="hover:text-sdu-red hover:scale-105">
                  {{ homework.title + "("+homework.create_at+")" }}
                </li>
              </ul>
            </td>
            <td class="px-5 py-5 border-b border-gray-200 bg-white text-sm">
              <button @click="deleteUser(user.sid)" class="text-sdu-red hover:text-sdu-red-dark">
                删除
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios';
import { GET_USERS_ALL, DELETE_USER } from '@/constant/api';

const users = ref([])

const getAllUsers = () => {
  axios({
    method: 'get',
    url: GET_USERS_ALL + "/"
  }).then(res => {
    console.log(res)
    if (res.data.code == 200) {
      users.value = res.data.data
    } else {
      alert(res.data.message)
    }
  })
    .catch(err => {
      console.error(err)
    })
}

const deleteUser = (sid) => {
  if (confirm(`确定要删除学号为 ${sid} 的用户吗？`)) {
    axios({
      method: 'delete',
      url: GET_USERS_ALL + "/" + sid
    }).then(res => {
      if (res.data.code == 200) {
        users.value = users.value.filter(user => user.sid !== sid)
        console.log("删除" + sid)
      } else {
        alert(res.data.message)
      }
    })
      .catch(err => {
        console.log(err)
      })
  }
}

const toIndexHtml = (hid) => {
  console.log("去" + hid)
  open("http://202.194.15.179:3009/uploads/" + hid , "_blank")
}

onMounted(() => {
  console.log('Component mounted, users data loaded.')
  getAllUsers()
})
</script>

<style scoped>
/* Add any additional styles here if needed */
</style>