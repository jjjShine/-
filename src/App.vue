<template>
  <div class="all">
  <Top />
  <Nav />
 <div class="allContent">
  <router-view></router-view>
 </div>
  <SchoolAddress/>
</div>
  
</template>
<script setup lang="ts" name="App">
import Top from "./components/Top.vue";
import Nav from "./components/Nav.vue";
import SchoolAddress from "./components/SchoolAddress.vue";
</script>
<style lang="scss">
  *{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  body,html{
    background-color: #f0f0f0; 
    min-width: 1200px; 
  }
   .all{
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      background-color: #f0f0f0; 
      .allContent{  
        width: 1200px;
      }
    }
</style>