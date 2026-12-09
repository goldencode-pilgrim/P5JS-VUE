<script setup lang="ts">
import { onMounted } from 'vue';
import p5 from 'p5';import { useP5 } from '../compossables/UseP5';

let positionX: number
let incrementum: number

const {continens} = useP5((p: p5, el: HTMLDivElement | null) =>{
p.setup = () => {
   positionX = 400
   incrementum = 6
   p.createCanvas(800,450)

 }
p.draw = () => {
  p.background(255)
  p.fill(200,0,0)
  p.noStroke()
  p.circle(positionX, 300, 150) 
  positionX += incrementum
  if (positionX > 925) positionX = -75

  p.mousePressed = () => {
    incrementum = incrementum == 0? 6: 0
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
     <div ref="continens" class="w-full"></div>
   </div>
</template>


<style scoped>

</style>