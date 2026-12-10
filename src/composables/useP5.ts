import p5 from "p5";
import { onMounted, onUnmounted, ref } from "vue";

export const useP5 = (sketchFn: (p: p5, node: HTMLDivElement | null) => void) => {
    
    const continens = ref<HTMLDivElement | null>();
    
    let instans: p5 | null = null;

    onMounted(() => {
       const node = continens.value;
       if (node) {
        instans = new p5((p) => sketchFn(p, node), node);
       }
    })

    onUnmounted(() => {
        instans?.remove();
    }
)

    return {
     continens
    }

}