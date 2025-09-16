<template>
    <div style="font-family:'my-font' ;" class="h-full w-full flex flex-row">
        <div class="w-[40%] rounded-r-[6vh] overflow-hidden shadow-2xl p-4 max-[1000px]:w-[66%]">
            <div class="flex flex-row items-center w-[100%] justify-between">
                <div class="flex flex-row items-center">
                    <div class="text-lg">
                        {{ title }}
                    </div>
                    <div class="text-sdu-red ml-4">
                        截止时间:{{ ddl }}
                    </div>
                </div>
                <div class="flex flex-row">
                    <div v-if="isAdmin" @click="updateTask(tid)" class="w-8 h-8 p-2 rounded-full bg-sdu-red">
                        <img src="../assets/edit.png" alt="">
                    </div>
                    <div v-if="isAdmin" @click="deleteTask(tid)" class="w-16 h-8 p-2 rounded-lg bg-sdu-red flex justify-center items-center text-white mx-3">
                        删除
                    </div>
                </div>
            </div>
            <div class="max-h-[84vh] overflow-y-auto mt-[1vh]" style="background-color: none;">
                <v-md-preview class="" :text="pdc"></v-md-preview>
            </div>
        </div>
        <div class="w-[56%] ml-[2%] rounded-r-[6vh] overflow-hidden shadow-2xl p-4 max-[1000px]:w-[30%]">
            <div class="flex flex-row items-center">作业列表
                <div @click="ShowSubmit(tid)"
                    class="p-2 w-20 rounded-lg text-white bg-sdu-red ml-2 hover:scale-110 duration-200">提交作业</div>
            </div>
            <div class="flex flex-col flex-grow-1 overflow-y-auto max-h-[85vh]">
                <div :style="{ backgroundColor: h.display ? '#d8f5a2' : '#bfdbfe' }" v-for="(h, index) in homeworks"
                    class="p-2 relative rounded-lg text-sdu-red-darker mt-2 flex justify-between max-[1000px]:flex-col">
                    <div @click="openModal(h.title, h.description, h.hid)"
                        class="text-right hover:scale-105 duration-200 flex-row hover:text-sdu-red-lightest">{{ h.title
                        }}</div>
                    <div class="text-right">{{ h.sid }}</div>

                    <!-- 下面只有管理员可以看见 -->
                    <div v-if="isAdmin" class="text-right">{{ h.note }}</div>
                    <div v-if="isAdmin" :style="{ color: h.display ? '#5A080C' : '#9B0D14' }" class="text-right">{{
                        h.display ? "已公开" : "未公开❗" }}</div>
                    <div @click="publicIt(h.hid)" v-if="(!h.display) && isAdmin"
                        class=" text-right hover:scale-105 duration-200 flex-row hover:text-sdu-red-lightest">公开</div>
                    <div v-if="isAdmin" @click="deleteIt(h.hid)"
                        class="text-right hover:scale-105 duration-200 flex-row hover:text-sdu-red-lightest">删除</div>
<!-- 下载按钮当 -->
                    <div v-if="h.display" class="text-right">
                      <a :href="`http://202.194.15.179:3009/homeworks/${h.hid}/download`" target="_blank" download>
                        <button class="p-2 w-20 rounded-lg text-white bg-sdu-red ml-2 hover:scale-110 duration-200">下载源码</button>
                      </a>
                    </div>

                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { ref, watch, inject } from 'vue'
import { onMounted } from 'vue';
import { onBeforeRouteUpdate } from 'vue-router';
import { useRoute } from 'vue-router'
import { GET_ALL_TASKS } from '@/constant/api';
import axios from 'axios';
const tid = ref('')
let index = 0;
const pdc = ref(``)
const title = ref('')
const ddl = ref('')
const isAdmin = ref(false)
const homeworks = ref([
    // {
    //     "hid": "A1B2C3D4E5F6",
    //     "sid": "202201234567",
    //     "username": "张三",
    //     "qq": "123456789",
    //     "title": "数据结构作业",
    //     "description": "# 数据结构作业\n\n本次作业要求实现一个简单的链表结构，包括插入、删除和遍历操作。",
    //     "note": "请在截止日期前提交。",
    //     "display": true,
    //     "created_at": "2024-10-01T10:00:00Z"
    // },
    // {
    //     "hid": "G7H8I9J0K1L2",
    //     "sid": "202201234568",
    //     "username": "李四",
    //     "qq": "987654321",
    //     "title": "计算机网络作业",
    //     "description": "## 计算机网络作业\n\n分析TCP/IP协议的工作原理，并完成相关实验。",
    //     "note": "",
    //     "display": true,
    //     "created_at": "2024-10-02T14:30:00Z"
    // },
    // {
    //     "hid": "M3N4O5P6Q7R8",
    //     "sid": "202201234569",
    //     "username": "王五",
    //     "qq": "555666777",
    //     "title": "软件工程项目",
    //     "description": "### 软件工程项目\n\n选择一个项目，编写需求文档并提交设计图。",
    //     "note": "请务必提交PDF格式的文档。",
    //     "display": false,
    //     "created_at": "2024-10-03T09:15:00Z"
    // },
    // {
    //     "hid": "S1T2U3V4W5X6",
    //     "sid": "202201234570",
    //     "username": "赵六",
    //     "qq": "222333444",
    //     "title": "人工智能导论",
    //     "description": "* 人工智能导论作业\n\n撰写一篇关于机器学习应用的论文，字数不少于1000字。",
    //     "note": "建议使用最新的文献进行参考。",
    //     "display": true,
    //     "created_at": "2024-10-04T16:45:00Z"
    // },
    // {
    //     "hid": "Y7Z8A9B0C1D2",
    //     "sid": "202201234571",
    //     "username": "钱七",
    //     "qq": "888999000",
    //     "title": "数据库管理系统",
    //     "description": "#### 数据库管理系统作业\n\n创建一个数据库并实现基本的CRUD操作。",
    //     "note": "请在周五之前完成。",
    //     "display": false,
    //     "created_at": "2024-10-05T12:20:00Z"
    // }
]
)


const ShowSubmit = inject('ShowSubmit')
const ShowPostTask = inject("ShowPostTask")
const openModal = inject('openModal')
const tasks = ref([])

const updateTask = (t) => {
    ShowPostTask(t)
}

const deleteTask = (t)=>{
    if (confirm('确定要删除该任务吗？此操作不可恢复！')) {
        axios({
            method:'delete',
            url:"tasks/"+t
        }).then(res => {
            if(res.data.code == 200){
                alert("成功删除")            
            }else{
                alert(res.data.msg)
            }
        })
    }
}

const deleteIt = (hid) => {
    if (confirm('确定要删除该作业吗？此操作不可恢复！')) {
        console.log("DELETE" + hid)
        axios({
            method: "delete",
            url: "homeworks/" + hid
        }).then(res => {
            if(res.data.code == 200){
                if (isAdmin.value) {
                    getAllHomework(tid.value)
                } else {
                    getPublicHomework(tid.value)
                }
            }else{
                alert(res.data.msg)
            }
        })
    }

const publicIt = (hid) => {
    console.log("PUBLIC" + hid)
    axios({
        method: "post",
        url: "homeworks/" + hid + "/public"
    }).then(res => {
        if(res.data.code == 200){
            if (isAdmin.value) {
                getAllHomework(tid.value)
            } else {
                getPublicHomework(tid.value)
            }
        }else{
            alert(res.data.msg)
        }
    })
}
const getAllTasks = ()=>{
  axios({
    method:'get',
    url:GET_ALL_TASKS+"/",
  }).then(res => {
    console.log(res)
    if(res.data.code == 200){
      let tasksa = res.data.data
      for(let i = 0;i < tasksa.length ;i++){
        tasksa[i].route = '/homework'+'?tid='+tasksa[i].tid+'&index='+i
      }
        tasks.value = tasksa
        let fitem = tasks.value[index]
        title.value = fitem.tname
        ddl.value = fitem.ddl
        pdc.value = fitem.content
    }else{
      alert(res.data.msg)
    }
  })
}
const getPublicHomework = (t) => {
    axios({
        method: 'get',
        url: 'tasks/' + t + '/homeworks'
    }).then(res => {
        if (res.data.code == 200) {
            homeworks.value = res.data.data
        } else {
            alert(res.data.message)
        }
    })
        .catch(err => {
            console.error(err)
        })
}

const getAllHomework = (t) => {
    axios({
        method: 'get',
        url: 'tasks/' + t + '/homeworks/admin'
    }).then(res => {
        if (res.data.code == 200) {
            homeworks.value = res.data.data
        } else {
            alert(res.data.message)
        }
    })
        .catch(err => {
            console.error(err)
        })
}

onMounted(() => {
    const route = useRoute()
    tid.value = route.query.tid
    index = route.query.index
    getAllTasks()
    isAdmin.value = localStorage.getItem("is_admin_for_sdu_ol") === "true"
    if (isAdmin.value) {
        getAllHomework(tid.value)
    } else {
        getPublicHomework(tid.value)
    }
})
onBeforeRouteUpdate((to, from) => {
    tid.value = to.query.tid
    index = to.query.index
    console.log(index)
})
watch(() => tid.value, (newValue, oldValue) => {
    tid.value = newValue
    getAllTasks()
    if (isAdmin.value) {
        getAllHomework(tid.value)
    } else {
        getPublicHomework(tid.value)
    }
    })
}
</script>
<style scoped>
@font-face {
    font-family: "my-font";
    src: url("../assets/myfont.ttf");
}
:deep(.vuepress-markdown-body){
    background-color: inherit;
}
</style>