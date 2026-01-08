import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_2_inside_Obj';



// 实现 CL_12 (Card) 库组件逻辑

export function useCard(props: IProps) {

  const tag = computed(() => 'div');



  const cardClasses = computed(() => {

    const classes = ['p-0-c-2-card'];

    if (props.shadow) {

      classes.push(`is-${props.shadow}-shadow`);

    }

    return classes;

  });



  const cardStyle = computed((): CSSProperties => {

    return {

      boxSizing: 'border-box',

      overflow: 'hidden',

      // Card 组件的基础样式，具体的尺寸定位在 UI.ts 中定义

    };

  });



  return { tag, cardClasses, cardStyle };

}