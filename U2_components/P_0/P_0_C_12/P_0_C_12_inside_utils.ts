import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_12_inside_Obj';



// 实现 CL_58 (Space) 库组件逻辑

export function useSpace(props: IProps) {

  const tag = computed(() => 'div');



  const spaceClasses = computed(() => {

    const classes = ['p-0-c-12-space'];

    if (props.direction) {

      classes.push(`p-0-c-12-space-${props.direction}`);

    }

    return classes;

  });



  const spaceStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      display: 'flex',

      flexDirection: props.direction === 'horizontal' ? 'row' : 'column',

      width: '100%',

    };

    

    // Align & Wrap 等属性可根据需要扩展，

    // 但此处主要作为一个 Wrapper 承载 C13

    

    return style;

  });



  return { tag, spaceClasses, spaceStyle };

}