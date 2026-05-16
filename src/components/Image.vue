<template>
<div :class="{img:true,active:isActive}">
  <img :src="url">
  <div class="mask"></div>
  <span class="text">{{ title }}</span>
</div>  
</template>
<script setup lang="ts" name="Image">
import { ref } from "vue";
defineProps(["title","url"])
const isActive = ref(false)
</script>
<style lang="scss" scoped>
  .img{
    height: 100%;
    position: relative;
    img{
      width: 100%;
      height: 100%;
    }
    .mask{
      position: absolute;
      background-color:rgba(0,0,0,0.5);
      height: 50px;
      width: 100%;
      bottom:0 ;
    }
    .text{
      position: absolute;
      color: #fff;
      font:16px 微软雅黑;
      bottom: 0;
      right: 18px;
      white-space: nowrap
    }

  }
  .img:hover{
    .mask{
      height: 100%;
    }
    .text{
      top:50%;
      left: 50%;
      bottom:auto;
      right:auto;
      transform: translate(-50%,-50%);
    }
  }
</style>