<template>
  <div class="right">
    <div class="notice">
      <div class="top" style="background-image: url('https://www.jxust.edu.cn/images/xxgg.png');">
       学校公告
       <span class="more">
      更多
      <span class="icon">
        <i class="iconfont icon-Double-Arrow" style="color: #eb971d; font:600 23px 'iconfont';"></i>
      </span>
    </span>
      </div>
      <ul class="content">
        <li v-for="item in schoolNoticeList" class="row">
          {{ item.title }}
           <span v-if="item.isNew" style="padding-left:10px ;"><img src="https://www.jxust.edu.cn/images/new.gif" ></span>
        </li>
      </ul>
    </div>
    <div class="notice">
      <div class="top" style="background-image: url('https://www.jxust.edu.cn/images/list5.png');">
       招标公告
       <span class="more">
      更多
      <span class="icon">
        <i class="iconfont icon-Double-Arrow" style="color: #eb971d; font:600 23px 'iconfont';"></i>
      </span>
    </span>
      </div>
      <ul class="content">
        <li v-for="item in bidNoticeList" class="row">
          {{ item.title }}
           <span v-if="item.isNew" style="padding-left:10px ;"><img src="https://www.jxust.edu.cn/images/new.gif" ></span>
        </li>
      </ul>
    </div>
  </div>
</template>
<script setup lang="ts" name="MessageRight">
const schoolNoticeList = [
  { title: "江西理工大学2026年博士研究生...", isNew: false },
  { title: "江西理工大学高等学历继续教育2...", isNew: false },
  { title: "江西理工大学2024年度中外合作...", isNew: false },
  { title: "江西理工大学2026年硕士研究生...", isNew: false },
  { title: "江西理工大学关于开展“十五五...", isNew: false }
];
const bidNoticeList = [
  { title: "(结果公示) 江西理工大学校工...", isNew: true },
  { title: "(竞价公告) 江西理工大学一批...", isNew: false },
  { title: "(比选公告) 校工会2026年度教...", isNew: false },
  { title: "(结果公示) 金雅居小区2026年...", isNew: false },
  { title: "(竞谈公告) 金雅居小区2026年绿...", isNew: false },
  { title: "(结果公示) 一批固定资产设备...", isNew: false },
  { title: "(结果公示) 江西理工大学校工...", isNew: false }
];
</script>
<style lang="scss" scoped>
  .right{
  .top{
      display: flex;
      position: relative;
      background-repeat: no-repeat;
      background-position: left center;
      padding-left: 30px;
      border-bottom:1px solid #eb971d ;
      height: 34px;
      border-bottom:1px solid #eb971d ;
      align-items: center;
      font:700 16px 微软雅黑;
      color: #4b4b4b;
      .more{
      display: flex;
      align-items: center;
      position: absolute;
      bottom: 5px;
      right: 0;
      color: #4b4b4b;
      font:14px 微软雅黑;
      .icon{
        margin:0 -3px;
        transform: translateY(2px);
      }
    }
  }
  .content{
    
    list-style: none;
    .row{
      font:14px 微软雅黑;
      color: #4b4b4b;
      height: 30px;
      line-height: 30px;
      padding-left: 20px;
    }
    .row:hover{
      color: #2881d7;
    }
  }
  }
</style>