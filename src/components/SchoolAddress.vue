<template>
  <div class="layout">
    <div class="content">
      <div class="badge">
      <img src="https://www.jxust.edu.cn/img/sydw.png">
    </div>
    <div class="text">
      <div class="row1">
        Copyright © 2024 www.jxust.edu.cn 江西理工大学 All Rights Reserved
      </div>
      <div class="row1">
         学校地址：
      </div>
      <div class="row2">
        ［赣州-三江校区（东园、西园）］江西省赣州市客家大道1958号  邮编：341000 
      </div>
      <div class="row2">
        ［赣州-红旗校区］江西省赣州市红旗大道86号  邮编：341000 
      </div>
      <div class="row2">
        ［南昌-南昌校区］江西省南昌市昌北开发区双港东大街1180号  邮编：330013
      </div>
      <div class="select">
        <span>移动版</span>
        <span>赣ICP备05001230号-1</span>
        <span>
          <img src="https://www.jxust.edu.cn/__local/D/02/89/DC0A46FC5B15B3363FFA78CF6C7_C267B386_4B38.png?e=.png">
          赣公网安备 36070202000070号
        </span>
      </div>
    </div>
    <div class="qrcode">
      <img src="https://www.jxust.edu.cn/images/erweima.jpg">
    </div>
    </div>
  </div>
</template>
<script setup lang="ts" name="">

</script>
<style lang="scss" scoped>
  .layout{
    display: flex;
    border-top:6px solid #90000a;
    height: 226px;
    width: 100%;
    background-color: #d1d1d1;
    justify-content: center;
    .content{
      display: flex;

      width: 1200px;
      position: relative;
      .badge{
      position: absolute;
      top:50%;
      left: 180px;
      transform: translateY(-30%);
      img{
        width: 75px;
        height: 80px;
      }
    }
    .text{
      margin-top: 45px;
      color: #4b4b4b;
      margin-left: 372px;
      font:14px 微软雅黑;
      .row1{
        margin-bottom: 8px;
      }
      .row2{
        margin-bottom: 8px;
        text-indent: 2em;
      }
      .select{
        margin-left: 7px;
        span{
          margin-right: 20px;
         img{
          transform: translateY(50%);
          margin-right: -4px;
         }
        }
        span:hover{
          color:#498ed7;
        }
      }
    }
    .qrcode{
      position: absolute;
      left: 1020px;
      bottom: 12px;
    }
    }
    
  }
</style>