<template>
    <div class="container mx-auto px-4 py-8">
        <h1 class="text-3xl font-bold text-sdu-red mb-6">个人信息</h1>

        <div class="bg-white shadow-md rounded-lg p-6 mb-6">
            <h2 class="text-xl font-semibold text-sdu-red mb-4">用户信息</h2>
            <p><strong>学号：</strong>{{ user.sid }}</p>
            <p><strong>姓名：</strong>{{ user.username }}</p>
            <p><strong>QQ：</strong>{{ user.qq }}</p>
            <p><strong>角色：</strong>{{ user.role_id === 1 ? '普通用户' : '管理员' }}</p>
            <p><strong>学院班级：</strong>{{ user.info }}</p>
            <p><strong>创建时间：</strong>{{ formatDate(user.created_at) }}</p>
        </div>

        <div class="bg-white shadow-md rounded-lg p-6 mb-6">
            <h2 class="text-xl font-semibold text-sdu-red mb-4">我的作业</h2>
            <ul class="list-disc list-inside">
                <li v-for="homework in user.homeworks" :key="homework.hid" class="mb-2 relative">
                    <a :href="`http://202.194.15.179:3009/uploads/${homework.hid}`" target="_blank" class="hover:text-sdu-red hover:scale-105">{{
                        homework.title }}</a>
                    <span @click="deleteHomework(homework.hid)"
                        class="absolute right-0 hover:text-sdu-red hover:scale-105">删除</span>
                </li>
            </ul>
        </div>

        <button @click="logout"
            class="bg-sdu-red hover:bg-sdu-red-dark text-white font-bold py-2 px-4 rounded transition duration-300 ease-in-out">
            注销账号
        </button>
    </div>
</template>

<script setup>
import router from '@/router';
import axios from 'axios';
import { ref } from 'vue';
import { onMounted } from 'vue'

// Mock user data
const user = ref({
})

const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    })
}

const logout = () => {
    if (confirm('确定要注销账号吗？此操作不可逆。')) {
        // 在实际应用中，这里应该调用注销API
        console.log('注销账号')
        axios.delete("users/" + localStorage.getItem("sid_for_sdu_ol")).then(res => {
            if (res.data.code == 200) {
                localStorage.removeItem('token_for_sdu_ol')
                localStorage.removeItem('username_for_sdu_ol')
                localStorage.removeItem('sid_for_sdu_ol')
                localStorage.removeItem('role_for_sdu_ol')
                localStorage.removeItem('is_admin_for_sdu_ol')
                console.log('Logging out...')
                alert("注销成功")
                router.push('/Login')
            } else {
                alert(res.data.msg)
            }
        })
    }
}

const toIndexHtml = (hid) => {
    open("http://202.194.15.179:3009/uploads/" + hid, "_blank")
}

const deleteHomework = (hid) => {
    if (confirm('确定要删除该作业吗？')) {
        console.log("DELETE" + hid)
        axios({
            method: "delete",
            url: "homeworks/" + hid
        }).then(res => {
            if (res.data.code == 200) {
                user.value.homeworks = user.value.homeworks.filter(h => h.hid !== hid)
                getMyInfo()
            } else {
                alert(res.data.msg)
            }
        })
    }
}

const getMyInfo = () => {
    axios({
        method: 'get',
        url: 'users/me'
    }).then(res => {
        if (res.data.code == 200) {
            user.value = res.data.data
        } else {
            alert(res.data.message)
        }
    })
}

onMounted(() => {
    getMyInfo()
})


</script>

<style scoped>
/* 可以在这里添加任何额外的样式 */
</style>