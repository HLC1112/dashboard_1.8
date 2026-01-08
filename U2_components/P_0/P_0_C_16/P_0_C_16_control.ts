import { ref } from 'vue';

import { IProps } from './P_0_C_16_inside_Obj';

import { appNavigate } from '../../../U5_router/U5_router';



export function useControl(props: IProps, emit: any) {

  const isHovered = ref(false);



  // Behavior B-008: ON CLICK, NAVIGATE to '/register' page.

  const handleClick = (event: MouseEvent) => {

    // 阻止默认链接行为（如果渲染为 a 标签）

    if (props.disabled) {

      event.preventDefault();

      return;

    }

    

    emit('navigate', props.targetUrl);

    

    if (props.targetUrl) {

      appNavigate(props.targetUrl);

    }

  };



  const handleMouseEnter = () => {

    if (!props.disabled) {

      isHovered.value = true;

    }

  };



  const handleMouseLeave = () => {

    isHovered.value = false;

  };



  return {

    handleClick,

    handleMouseEnter,

    handleMouseLeave,

    isHovered,

  };

}