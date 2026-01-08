import { ref, onMounted, onUnmounted, computed } from 'vue';

import { IProps } from './P_0_C_19_inside_Obj';

import { illustrationPath } from './P_0_C_19_U6_assets';



export function useControl(props: IProps) {

  // Behavior B-010: ON RESIZE, IF width < 1024, SET visibility to 'hidden'.

  const isVisible = ref(true);

  const threshold = props.hideWidthThreshold || 1024;



  const handleResize = () => {

    if (window.innerWidth < threshold) {

      isVisible.value = false;

    } else {

      isVisible.value = true;

    }

  };



  onMounted(() => {

    handleResize(); // Initial check

    window.addEventListener('resize', handleResize);

  });



  onUnmounted(() => {

    window.removeEventListener('resize', handleResize);

  });



  // 图片资源路径

  const imageSrc = computed(() => illustrationPath);



  return {

    isVisible,

    imageSrc

  };

}