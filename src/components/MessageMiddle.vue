<template>
  <div class="middle">
    <div class="top">
  <div class="title" @mouseenter="newsDateActive=0">
      江理新闻
    </div>
    <ul class="otherTitle">
      <li @mouseenter="newsDateActive=1">
        校园传真
      </li>
      <li @mouseenter="newsDateActive=2">
        媒体江理
      </li>
      <li @mouseenter="newsDateActive=3">
        学术活动
      </li>
    </ul>
    </div>
      <transition name="change" mode="out-in">
      <div class="content" :key="newsDateActive">
      <div class="topNew">
      <div class = "title">
        {{ newsDataList[newsDateActive]?.title }}
     </div>
     <div class = "topNewContent">
      {{ newsDataList[newsDateActive]?.content }}
      <span style="color: #cf0000;font:12px 宋体">[点击查看]</span>
     </div>
    </div> 
    <ul  class="newsList">
      <li class="row" v-for = "item in newsDataList[newsDateActive]?.news" :key="item.title">
        <span class = "text">{{ item.title }}</span>
        <span v-if="item.isNew" style="padding-left:10px ;"><img src="https://www.jxust.edu.cn/images/new.gif" ></span>
        <span class="date">[{{ item.date }}]</span>
      </li>
    </ul>
    </div>
    </transition>
    <span class="more">
      更多
      <span class="icon">
        <i class="iconfont icon-Double-Arrow" style="color: #eb971d; font:600 23px 'iconfont';"></i>
      </span>
    </span>
  </div>
</template>
<script setup lang="ts" name="MessageMiddle">
import { ref } from 'vue';
const newsDateActive = ref(0)
const newsDataList = [
  {
    id: 1,
    title: "张维为教授做客八角讲坛，纵论百年变局与大国抉择",
    content: "本网讯5月8日，我校八角讲坛第226期在志远会议中心开讲。本期讲坛特邀复旦大学特聘教授、复旦大学中国研究院院长、中国话语研究领军学者张维为教授莅临授课...",
    news: [
      { title: "江西省法学会红色法治宣讲团宣讲活动在我校举行", date: "2026-05-08", isNew: true },
      { title: "我校主办期刊入选2026年度华东地区高校科技期刊建设示范...", date: "2026-05-06", isNew: false },
      { title: "汇聚法治智慧，护航资源安全——战略性矿产安全法律服务...", date: "2026-05-06", isNew: false },
      { title: "饭卡里的“江理温度”：“无声餐补”写就双向奔赴", date: "2026-05-04", isNew: false },
      { title: "【正风实干 争创一流】凝心聚力担使命 廉洁实干启新程—...", date: "2026-05-01", isNew: false },
      { title: "我校召开纪念五四运动107周年暨2025-2026学年度共青团先...", date: "2026-05-01", isNew: false },
      { title: "祝贺！我校六位校友荣获2026年全国五一劳动奖章", date: "2026-04-30", isNew: false },
      { title: "【理工人】把青春献给边疆！《江西日报》头版讲述我校学...", date: "2026-04-30", isNew: false }
    ]
  },
  {
    id: 2,
    title: "喜报!我校民盟基层委员会获民盟市委会多项荣誉",
    content: "本网讯近日，民盟赣州市委会对2025年度全市盟务工作先进单位及先进个人进行了表彰，我校民盟基层委员会获得多项荣誉。其中，民盟江西理工大学基层委员会荣...",
    news: [
      { title: "安全工程学院：传承赣南采茶非遗 打造特色课间文体课堂", date: "2026-05-08", isNew: true },
      { title: "喜报！我校在中青校媒（江西）可视化融媒体评选活动中获...", date: "2026-05-06", isNew: false },
      { title: "我校圆满完成两期学生初级救护员培训工作", date: "2026-05-06", isNew: false },
      { title: "赓续五四荣光，勇担时代重任——法学院开展五四青年节系...", date: "2026-05-02", isNew: false },
      { title: "闻声辨字，秉笔成文——外国语学院汉字听写大赛精彩落幕", date: "2026-05-01", isNew: false },
      { title: "工业软件学院党委“学生党支部‘思政-专业-成果’协同育...", date: "2026-04-30", isNew: false },
      { title: "江西省盐业集团股份有限公司党委书记、董事长万李一行来访", date: "2026-04-30", isNew: false },
      { title: "我校召开2026年学生心理普查工作会议", date: "2026-04-30", isNew: false }
    ]
  },
  {
    id: 3,
    title: "《凤凰网》：江西理工大学联动赣州经开区开展校地协作...",
    content: "为厚植劳动情怀、深化校地协作、上好“行走的思政课”，近日，江西理工大学联合赣州经开区，组织49名师生前往江西三晶新能源、耀能新能源（赣州）、赣州澳...",
    news: [
      { title: "《新华网》：用温情呵护成长 江理把关爱藏在饭卡里", date: "2026-05-11", isNew: true },
      { title: "《江西学习平台》：江西：将餐补悄悄打入学生饭卡“隐形...", date: "2026-05-09", isNew: true },
      { title: "《江西省教育厅》：将餐补悄悄打入学生饭卡，温暖又有尊...", date: "2026-05-09", isNew: true },
      { title: "《人民网》：江西理工大学多举措服务师生解难题", date: "2026-05-09", isNew: true },
      { title: "《人民网》：江西理工大学开展校地协作进企研学活动", date: "2026-05-09", isNew: true },
      { title: "【江西思政微信公众号】：以师生为中心 以实干显担当一...", date: "2026-05-09", isNew: true },
      { title: "《大江新闻》：江西理工大学用心用情解决师生“急难愁盼...", date: "2026-05-09", isNew: true },
      { title: "《中国网》：江西理工大学联动赣州经开区开展校地协作进...", date: "2026-05-08", isNew: true }
    ]
  },
  {
    id: 4,
    title: "理图之约｜探索学术资源，助力科研写作与投稿",
    content: "主讲人：虞昊安讲座时间：2026年5月14日（周四）下午15:00-16:00\n讲座地点：三江校区（西园）阳明楼一楼109阶梯教室\n讲座主题：探索ACS数据库学术资源，助力...",
    news: [
      { title: "理图之约｜法律资源检索素养提升---Lexis全球法律数据库...", date: "2026-04-18", isNew: false },
      { title: "理图之约｜智慧科研三重奏：AI驱动的文献挖掘×论文黄金...", date: "2026-04-18", isNew: false },
      { title: "理图之约｜“化苑红烛讲坛”：纳米化学前沿进展", date: "2025-12-03", isNew: false },
      { title: "八角讲坛：《从胜利走向胜利——“九三阅兵”天安门广场...", date: "2025-12-03", isNew: false },
      { title: "超算大讲堂：电学的世界，从计算说起", date: "2025-11-27", isNew: false },
      { title: "清江学术论坛：国家自然科学基金申请的心得体会与分享交流", date: "2025-11-26", isNew: false },
      { title: "理图之约｜高效开展文献写作与选刊投稿——利用Web of S...", date: "2025-11-24", isNew: false },
      { title: "清江学术论坛：柔性电力技术及其应用", date: "2025-11-05", isNew: false }
    ]
  }
];
</script>
<style >
  .middle{
    position: relative;
    border-bottom:1px solid #eb971d ;
    .top{
      display: flex;
      height: 33px;
      padding-left: 30px;
      border-bottom:1px solid #eb971d;
      background-image: url("https://www.jxust.edu.cn/img/list2.jpg");
      background-repeat: no-repeat;
      background-position: left bottom;
      justify-content: space-between;
      .title{
         font:900 18px 微软雅黑;
          color:#cf0000;
          line-height: 33px;
          padding-left: 8px;
      }
      .otherTitle{
      display :flex;
      list-style: none;
      font:700 16px 微软雅黑;
      color:#4b4b4b;
      align-items: center;
      background-color: #ccc;
      li{
        padding:0 13px;
        
      }
      li:not(:last-child){
        border-right:1px solid #000 ;
      }
    }
    }
    .change-enter-to,.change-leave-from{
      opacity: 1;
    }
    .change-enter-from,.change-leave-to{
      opacity: 0;
    }
    .change-enter-active,.change-leave-active{
      transition: all 0.1s ease;

    }
      .content{
        margin-left: 15px;
        .topNew{
            margin-top: 15px;
          .title{
            font:700 18px 微软雅黑;
            color: #cf0000;
            text-align: center;
            padding-bottom: 10px;
          }
          .topNewContent{
            text-indent: 2em;
            font:12px 宋体;
             color: #4b4b4b;
             padding-left: 15px;
             line-height: 2;
          }
        }
        .newsList{
          border-top:1px solid #cccccc; 
          display: flex;
          list-style: none;
          flex-direction: column;
          width: 530px;
          margin-top: -3px;
          padding-top: 6px;
          .row{
            margin-bottom: 12px;
            position: relative;
            .text{
            font:14px 微软雅黑;
            color: #4b4b4b;
          }
         .text:hover{
              color: #2881d7;
            }
          .date{
            position: absolute;
            color: #999;
            font:14px 微软雅黑;
            right: 0;
          }
          }
      } 
    }
    .more{
      display: flex;
      align-items: center;
      position: absolute;
      bottom: 2px;
      right: 11px;
      color: #4b4b4b;
      font:14px 微软雅黑;
      .icon{
        margin-left: -3px;
        transform: translateY(2px);
      }
    }
  }
</style>