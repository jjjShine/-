<template>
  <div class="layout">
    <div v-for ="(item,index) in linkList" :key="item.title" @mouseenter="activeIndex=index" :class="{box:true,active:activeIndex===index}">
      <img :src="activeIndex===index?item.isActiveUrl:item.url">
      <div class="text">
        {{ item.title }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts" name="">
import { ref } from "vue";
const activeIndex = ref(0);
const linkList = [
  {
    title:"党群机构",
    url:"https://www.jxust.edu.cn/images/select2.png",
    isActiveUrl:"	https://www.jxust.edu.cn/images/select2_on.png"
  },
  {
    title:"教学、研究机构",
    url:"https://www.jxust.edu.cn/images/select3.png",
    isActiveUrl:"https://www.jxust.edu.cn/images/select3_on.png"
  },
  {
    title:"行政、教辅机构",
    url:"https://www.jxust.edu.cn/images/select1.png",
    isActiveUrl:"https://www.jxust.edu.cn/images/select1_on.png"
  },
  {
    title:"常用链接",
    url:"https://www.jxust.edu.cn/images/select6.png",
    isActiveUrl:"https://www.jxust.edu.cn/images/select6_on.png"
  }
]
</script>
<style lang="scss" scoped>
  .layout{
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 55px;
    .box{
      display: flex;
      flex-direction: column;
      width: 300px;
      justify-content: center;
      align-items: center;
      font:14px 微软雅黑;
      color:rgb(75, 75, 75);
      .text{
        height: 35px;
        line-height: 35px;
      }
    }
    .box.active{
      color: rgb(242, 194, 128);
    }
  }
</style>