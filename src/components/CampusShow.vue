<template>
  <div class="campusShow" @mouseenter="stopChange" @mouseleave="startChange">
    <transition name="animation" >
    <img :src="ShowList[currentIndex]" :key="currentIndex" >
    </transition>
    <i class="iconfont icon-shangpinzhutudixiangundongjiantou" style="right: 30px;" @click="nextImage"></i>
    <i class="iconfont icon-shangpinzhutudibugundongjiantou2" style="left: 30px;" @click="prevImage"></i>
  </div>
</template>
<script setup lang="ts" name="CampusShow">
import { ref } from "vue";
const currentIndex=ref(0);
const ShowList=["https://www.jxust.edu.cn/images/lixia2.jpg",
                "https://www.jxust.edu.cn/images/sanjiangxiaoqufengjing1.png",
                "https://www.jxust.edu.cn/images/19/05/08/1dmmstbxvm/qingchundadao.jpg",
                "https://www.jxust.edu.cn/images/19/05/08/1dmmstbxvm/jiancelou.jpg",
                "https://www.jxust.edu.cn/images/jianshexituyiliudaxue.png",
                "https://www.jxust.edu.cn/images/zhengquezhengjiguan.jpg"
    ]

const nextImage = () => {
  currentIndex.value = (currentIndex.value + 1) % ShowList.length;
};

const prevImage = () => {
  currentIndex.value = (currentIndex.value - 1 + ShowList.length) % ShowList.length;
};
let time=setInterval(nextImage,4000)
function stopChange(){
  clearInterval(time);
}
function startChange(){
  time=setInterval(nextImage,4000)
}
</script>
<style scoped>
  .campusShow{
    position: relative;
    height: 330px;
    img{
      position: absolute;
      width: 1200px;
      height: 330px;
    }
    .animation-enter-from, .animation-leave-to {
      opacity: 0;
    }
    .animation-enter-active, .animation-leave-active {
      transition: opacity 1s;
    }
    .animation-enter-to,.animation-leave-from{
      opacity: 1;
    }
    .iconfont{
      position: absolute;
      font-size: 35px;
      color: rgba(255,255,255,0.5);
      top: 50%;
      transform: translateY(-50%);
    }
    .iconfont:hover{
      color: rgba(255,255,255);
    }
  }
</style>