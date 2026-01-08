import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_18_inside_Obj';



// 实现 CL_30 (Image) 库组件逻辑

export function useImage(props: IProps) {

  const tag = computed(() => 'img');



  const imageClasses = computed(() => {

    const classes = ['p-0-c-18-image'];

    return classes;

  });



  const imageStyle = computed((): CSSProperties => {

    return {

      display: 'block',

      maxWidth: '100%',

      objectFit: props.fit || 'contain',

    };

  });



  return { tag, imageClasses, imageStyle };

}