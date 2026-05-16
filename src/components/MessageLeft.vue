<template>
  <div class="left">
    <div class="news">
      <div class ="title">
        图片新闻
      </div>
      <div class="img" @mouseenter="stopChange" @mouseleave="startChange">
        <transition name="change">
        <img :src="imgList[currentIndex]?.url" :title="imgList[currentIndex]?.title" :key="imgList[currentIndex]?.id">
        </transition >
        <div class="index">
          <div v-for="item in imgList.length" class="num" :class="{active:currentIndex===item-1}" @mouseenter="changeAtive(item)" @mouseleave="stopActive">{{ item }}</div>
        </div>
      </div>
    </div>
    <div class="channel">
      <div class ="title">
        快速通道
      </div>
      <ul class="chanList">
        <li v-for="item in chanImgList" :key="item.id" class="chan">
         <img :src="item.url" :title="item.title">
         <div class="chantitle">
          {{ item.title }}
         </div>
        </li>
      </ul>
    </div>
  </div>
</template>
<script setup lang="ts" name="MessageLeft">
import {ref} from "vue";
const currentIndex = ref(0);
let time2:number;
const imgList = [
  {id:"1",title:"我校2026年辅导员素质能力提升训练营圆满收官",url:"https://www.jxust.edu.cn/__local/3/44/AB/098E6D3D228331F6BA814F0E5F8_C46CFFDF_1AC69.jpg"},
 {id:"2",title:"我校承办公共安全连续性与组织韧性研讨会暨全国公共安全基础标准化技术委员会连续性和组织韧性工作组 2026 年年度工作会议",url: "https://www.jxust.edu.cn/__local/B/0C/91/395984D8DA8331A77F4D3CB0ECD_4EE23950_234D1.jpeg"},
  {id:"3",title:"江西省社科联副主席杨会清一行来校调研指导",url:"https://www.jxust.edu.cn/__local/F/4A/31/1526251090FCCA99E6ACB28B80D_40A66BB4_15111.jpg"},
]
const chanImgList=[
  {id:"1",title:"智慧校园",url:"https://www.jxust.edu.cn/icon/icon111.png"},
  {id:"2",title:"图书馆",url:"https://www.jxust.edu.cn/icon/icon3.png"},
  {id:"3",title:"江理官微",url:"https://www.jxust.edu.cn/images/wx.png"},
  {id:"4",title:"deepseek",url:"https://www.jxust.edu.cn/images/deepseeklogo.png"}
]
let time=setInterval(()=>{
currentIndex.value = (currentIndex.value+1)%imgList.length;
},4000)
function stopChange(){
  clearInterval(time);
}
function startChange(){
  time = setInterval(()=>{
    currentIndex.value = (currentIndex.value+1)%imgList.length;
  },4000)
}
function changeAtive(index:number){
time2=setTimeout(()=>{
currentIndex.value = index-1;
},100)  
}
function stopActive(){
  clearTimeout(time2);
}
</script>
<style>
  .left{
   .news{
    .title{
      display: flex;
      height: 34px;
      border-bottom:1px solid #eb971d ;
      align-items: center;
      font:700 16px 微软雅黑;
      color: #4b4b4b;
      background-image: url("https://www.jxust.edu.cn/img/list1.jpg");
      background-repeat: no-repeat;
      background-position: left center;
      padding-left: 30px;
    }
    .img{
      margin-top: 10px;
      position: relative;
      height: 190px;
      img{
        position: absolute;
        width: 100%;
        height: 190px;
      }
      .index{
        display: flex;;
        position: absolute;
        width: 50px;
        justify-content: space-between;
        bottom: 5px;
        right: 7px;
        .num{
          height: 15px;
          width: 15px;
          background-color: #fff;
          font:14px 微软雅黑;
          color: #4b4b4b;
          line-height: 15px;
          text-align: center;
        }
        .num.active{
          background-color: #ff0200;
          color: #fff;
          transform: translateY(-1px);
        }
      }
      .change-enter-from, .change-leave-to {
          opacity: 0;
        }
        .change-enter-active, .change-leave-active {
          transition: opacity 0.2s;
        }
        .change-enter-to, .change-leave-from {
          opacity: 1;
        }
    }
   }
   .channel{
    .title{
      display: flex;
      height: 34px;
      border-bottom:1px solid #eb971d ;
      align-items: center;
      font:700 16px 微软雅黑;
      color: #4b4b4b;
      background-image: url("https://www.jxust.edu.cn/img/list4.jpg");
      background-repeat: no-repeat;
      background-position: left center;
      padding-left: 30px;
      margin-top: 8px;
    }
    .chanList{
      display: flex;
      justify-content: space-between;
      padding-top: 42px;
      list-style: none;
      .chan{
        display: flex;
        width: 65px;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        .chantitle{
          margin-top: 3px;
          font:12px 微软雅黑;
          color: #4d4d4d;
        }
      }
    }
   }
  }
</style>