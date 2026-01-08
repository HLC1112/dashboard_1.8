import { ref, reactive, onMounted, onUnmounted, computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_18_inside_Obj';

import { illustrationPath } from './P_0_C_18_U6_assets';



export function useControl(props: IProps) {

  // Behavior B-009: 

  // 1. ON RESIZE, IF width < 1024, HIDE.

  // 2. ON MOUSE MOVE, APPLY transform: translate() based on cursor offset (Parallax).



  // --- Visibility Logic ---

  const isVisible = ref(true);

  const threshold = props.hideWidthThreshold || 1024;



  const handleResize = () => {

    if (window.innerWidth < threshold) {

      isVisible.value = false;

    } else {

      isVisible.value = true;

    }

  };



  // --- Parallax Logic ---

  const parallaxStyle = reactive<CSSProperties>({

    transform: 'translate(0px, 0px)',

    transition: 'transform 0.1s ease-out', // 平滑移动

  });



  const handleMouseMove = (event: MouseEvent) => {

    if (!isVisible.value) return;

    

    // 简单的视差计算：鼠标相对于屏幕中心的偏移量 * 移动因子

    const moveFactor = 0.02; // 移动系数，可调整

    const x = (event.clientX - window.innerWidth / 2) * moveFactor;

    const y = (event.clientY - window.innerHeight / 2) * moveFactor;



    parallaxStyle.transform = `translate(${x}px, ${y}px)`;

  };



  onMounted(() => {

    handleResize(); // Initial check

    window.addEventListener('resize', handleResize);

    window.addEventListener('mousemove', handleMouseMove);

  });



  onUnmounted(() => {

    window.removeEventListener('resize', handleResize);

    window.removeEventListener('mousemove', handleMouseMove);

  });



  // 图片资源路径

  const imageSrc = computed(() => illustrationPath);



  return {

    isVisible,

    imageSrc,

    parallaxStyle

  };

}