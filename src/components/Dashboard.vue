<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
import { Links } from './router/index.ts';
</script>
<template>
    <nav class="bg-white border border-gray-200 fixed z-30 w-full">
    <div class="px-5 py-2">
    <div class="flex justify-between items-center">
       <span class="text-xl font-bold flex items-center justify-center">
        p5js-vue
     </span>
     <div class="bg-indigo-700 text-white h-10 w-10 rounded-full flex items-center justify-center ">
        VL
     </div>  
    </div>
    </div>
    </nav>
    <aside class="fixed hidden lg:flex flex-col h-full w-56 top-0 left-0 pt-14 flex-shink-0 bg-gray-300">
    <div class="flex flex-col flex-1 min-h-0 border border-gray-200 bg-white pt-5 pb-4 overflow-y-auto px-1">
        <ul class="space-y-2 pl-4 pb-2">
       <li v-for="link in Links" :key="link.to">
         <RouterLink :to="`/${link.to}`
         "active-class="font-semibold text-blue-600 "
         >
         {{ link.name }}
         </RouterLink>
       </li>
     </ul> 
    </div>
    </aside>

 <div class="bg-gray-200 w-full pt-14 min-h-[calc(100vh-50px)] relative overflow-auto lg:ml-56 lg:w-[calc(100%-14rem)]">
      <RouterView/> 
</div>

</template>


<style scoped>

</style>