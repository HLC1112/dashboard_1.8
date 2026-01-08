import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_22_inside_Obj';



// 实现 CL_30 (Image) 库组件逻辑

export function useImage(props: IProps) {

  const tag = computed(() => 'img');



  const imageClasses = computed(() => {

    const classes = ['p-0-c-22-image'];

    return classes;

  });



  const imageStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      display: 'block',

      width: props.width ? `${props.width}px` : '40px', // 默认 Logo 大小，可根据实际调整

      height: props.height ? `${props.height}px` : '40px',

      objectFit: props.fit || 'contain',

    };

    return style;

  });



  return { tag, imageClasses, imageStyle };

}