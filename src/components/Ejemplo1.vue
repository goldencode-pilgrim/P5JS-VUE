<script setup lang="ts">
import { onMounted } from 'vue';
import { useP5 } from '../compossables/useP5';
import p5 from 'p5';
import { ref } from 'vue';
let positionX: number
const incrementum = ref<number>(6)
let prevIncrementum = 6

const {continens} = useP5((p: p5, el: HTMLDivElement | null) =>{
p.setup = () => {
   positionX = 400
   p.createCanvas(800,450)

 }
p.draw = () => {
  p.background(255)
  p.fill(200,0,0)
  p.noStroke()
  p.circle(positionX, 300, 150) 
  positionX += incrementum.value
  if (positionX > 925) positionX = -75

  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > 800 || p.mouseY > 450) return
    if (incrementum.value === 0)  {
      incrementum.value = prevIncrementum
    }
    else {
      prevIncrementum = incrementum.value
      incrementum.value = 0
    }
    
  }


}
})
 



 

onMounted (() =>{
console.log(continens.value?.clientWidth)
 if (continens.value) {
    continens.value.style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.15)'
 }
    
})
</script>
<template>
   <div class="flex justify-center mt-6">
     <div ref="continens" class="w-fit"></div>
   </div>

   <div class="flex justify-center mt-10 items-center gap-4">
     <label class="text-lg">Velocidad: {{ incrementum }}</label>
     <input type="range" min="0" max="20" v-model.number="incrementum" clas="w-72 h-3">
   </div>
</template>


<style scoped>

</style>