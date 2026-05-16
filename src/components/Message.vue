<template>
  <div class="message">
    <MessageLeft class="left"/>
    <MessageMiddle class="middle"/>
    <MessageRight class="right"/>
  </div>
</template>
<script setup lang="ts" name="Message">
import MessageLeft from './MessageLeft.vue';
import MessageMiddle from './MessageMiddle.vue';
import MessageRight from './MessageRight.vue';

</script>
<style>
  .message {
    display: flex;
    margin: 20px 0;
    height: 433px;
    justify-content: space-between;
    .left{
      width: 300px;
    }
    .middle{
     width: 560px;
    }
    .right{
      width: 300px;
    }
  }
</style>