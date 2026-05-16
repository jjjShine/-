<template>
  <div class="images">
    <div class="maxImage">
      <Image title="三江校区南阳门" url="https://www.jxust.edu.cn/__local/6/47/8B/230BF11241DCA7F2F087D6A98E8_5600231E_1AC39.jpg"></Image>
    </div>
    <div class="minImage">
      <div class="box">
        <Image title="红旗校区大门" url="https://www.jxust.edu.cn/__local/2/83/C5/65D06A9584A71489329C443059E_385CE8D0_1696E.jpg"></Image>
      </div>
      <div class="box">
        <Image title="南昌校区大门" url="https://www.jxust.edu.cn/__local/6/2B/BC/33A832E80B8DA77D2404C4D37D2_237DA2F1_E5D8.jpg"></Image>
      </div>
    </div>
    <div class="maxImage">
      <Image title="三江校区鸟瞰图" url="https://www.jxust.edu.cn/__local/8/1F/4D/8C8A20DDA6A3C089D1C3ED8B2F9_8DAE813F_11905.jpg"></Image>
    </div>
    <div class="minImage">
      <div class="box">
        <Image title="三江校区体育馆" url="https://www.jxust.edu.cn/__local/3/D8/59/CB3BA277F0F05B628BDA3838063_2EFB5818_1BAE6.jpg"></Image>
      </div>
      <div class="box">
        <Image title="国家稀土功能材料创新" url="https://www.jxust.edu.cn/__local/1/E1/CD/76B2D8B56F196AFDE482E39ED0A_F75C40D6_15656.jpg"></Image>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts" name="">
import Image from './Image.vue';
</script>
<style>
  .images{
    display: flex;
    .maxImage{
      width: 360px;
      height: 220px;
     
    }
    .minImage{
      width: 240px;
      height: 220px;
      .box{
        height: 110px;
      }
    }

  }
</style>