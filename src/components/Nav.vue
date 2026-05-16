<template>
  <div class="line">
      <ul class="nav">
        <li v-for="(item, index) in navList" @mouseenter="item.isShowSubnav = true" @mouseleave="item.isShowSubnav = false">
          <router-link class="router-link" :to="{
            path:item.path,
            query:{title:item.title}
          }" @click="activeIndex = index" :class="{active:index===activeIndex}">{{ item.title }}</router-link>
          <ul class="subnav" >
            <li v-for="subItem in item.list" :key="subItem" >
             <div >
              {{ subItem }}
             </div>
            </li>
          </ul>
        </li>
      </ul>
  </div>
</template>
<script setup lang="ts" name="Nav">
import { reactive,ref } from 'vue'
const activeIndex = ref(0)
const navList=reactive([
  {title:'首页',list: [],path:'/'},
  {title:'学校概况',list:["学校简介","历史沿革","现任领导","历任领导","领导关怀","杰出校友","校园导游","学校标识","学校章程"],path:'/school',isShowSubnav:false},
  {title:'教学工作',list:["本科生教育","继续教育","课程中心"],path:'/teaching',isShowSubnav:false},
  {title:'研究生教育',list:[],path:'/graduates',isShowSubnav:false},
  {title:'科学研究',list:["社会科学处","科学技术处"],path:'/research',isShowSubnav:false},
  {title:'招生就业',list:["本科生招生","研究生招生","成人招生","本科生就业","研究生就业"],path:'/recruitment',isShowSubnav:false},
  {title:'人才引进',list:["校本部","南昌校区"],path:'/talent',isShowSubnav:false},
  {title:'国际交流',list:["江理国际","留学江理"],path:'/international',isShowSubnav:false},
  {title:'创兴创业',list:[],path:'/entrepreneurship',isShowSubnav:false},
])
</script>
<style lang="scss" scoped>
  .line{
    display: flex;
    justify-content: center;
    background-color: #8f000b;
    height: 40px;
    width: 100%;
    z-index: 100;
    .nav{ 
      display: flex;
      width: 1200px;
      justify-content:flex-start;
      list-style: none;
      li{
        width: 127px;
        position: relative;
        .router-link{
          color: #fff;
          text-decoration: none;
          display: inline-block;
          width: 109px;
          height: 40px;
          text-align: center;
          line-height: 40px;
        }
        .router-link.active{
          background-color: #ea9922;
        }
        // .router-link-exact-active{
        //   background-color: #ea9922;
        // }
        .subnav{
          background-color: #8f000b;
          position: absolute;
          list-style: none;
          white-space: nowrap;
          color: #fff;
          max-height: 0;
          overflow: hidden;
          transition: all 0.7s ease;
          li{
            display: flex;
             align-items: center;
            height: 40px;
            width: 109px;
          div{
           
            width: 109px;
            height: 30px;
            line-height: 30px;
            text-align: center;
        }
        div:hover{
          background-color: #ea9922;
          }
        }
      }
      }
      li:hover{
        .router-link{
          background-color: #ea9922;
        }
        .subnav{
          max-height: 200px;
        }
      }
    }
    .nav:hover{
      .router-link:hover{
        background-color: #ea9922;
      }
      .router-link.active:not(:hover){
        background-color: #8f000b;
      }
    }
  }
</style>