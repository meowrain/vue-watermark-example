<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
// 示例：判断水印是否开启
const isWaterMarkOpen = import.meta.env.VITE_WATER_MARK && import.meta.env.VITE_WATER_MARK !== 'false';
// 示例：获取水印文本
const waterMarkText = import.meta.env.VITE_WATER_MARK || '默认水印-请配置环境变量';

console.log('水印开启状态：', isWaterMarkOpen);
console.log('水印文本：', waterMarkText);
</script>

<template>
  <div id="root-app" v-watermark>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  <HelloWorld msg="Vite + Vue" />
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
#root-app {                                                                                                 
    min-height: 100vh;                                                                                        
    width: 100%;                                                                                              
  }         
</style>
