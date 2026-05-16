<template>
  <div class="top">
    <img src="https://www.jxust.edu.cn/images/logo.jpg" title="江西理工大学-红色版" ">
     <div class="role">
      <ul>
        <li v-for="item in roleList" :title="item.roleName?item.roleName:item.title" >
          <a :href="item.url">
           <div class="rolename"> {{item.roleName }}</div>
            <img :src="item.iconSrc">
          </a>
        </li>
      </ul>
    </div>
  </div>
 
</template>
<script setup lang="ts" name="Top">
const roleList = [
  {roleName:'考生',iconSrc:'https://www.jxust.edu.cn/img/k1.jpg',url:'https://zs.jxust.edu.cn/'},
  {roleName:'在校生',iconSrc:'https://www.jxust.edu.cn/img/k2.jpg',url:'https://info.jxust.edu.cn/'},
  {roleName:'校友',iconSrc:'https://www.jxust.edu.cn/img/k3.jpg',url:'https://wlc.jxust.edu.cn/'},
  {roleName:'教职工',iconSrc:'https://www.jxust.edu.cn/img/k4.jpg',url:'https://info.jxust.edu.cn/'},
  {roleName:'访客',iconSrc:'https://www.jxust.edu.cn/img/k5.jpg',url:'https://www.jxust.edu.cn/xxgk/xxjj.htm'},
  {roleName:'书记校长信箱',iconSrc:'https://www.jxust.edu.cn/images/mail.png',url:'https://www.jxust.edu.cn/info/1131/24393.htm'},
  {roleName:'校历',iconSrc:'https://www.jxust.edu.cn/images/5b3f601d2f38b_610.png',url:'https://www.jxust.edu.cn/index/xl.htm'},
  {roleName:'',title:'English',iconSrc:'https://www.jxust.edu.cn/images/540597744541.png',url:'https://e.jxust.edu.cn/'},
  ]
</script>
<style lang="scss" scoped>
  .top {
    display: flex;
    width: 1200px;
    height: 110px;
    align-items: center;
    // margin: 0 auto;
    justify-content: space-between;
     .role{
    width: 509px;
    height: 65px;
    
    ul{
      display: flex;
      list-style: none;
      li{
        a{
          display: flex;
          text-decoration: none;
          color: #4b4b4b;
          font-size: 14px;
          flex-wrap: wrap;
          justify-content: center;
          img{
            
            height: 26px;
          }
          .rolename{
            height: 30px;
            min-width: 10px;
            line-height: 30px;
          }
        }
        a:hover{
          color: rgb(74, 146, 219);
        }
      }
    }
  }
  }
 
</style>