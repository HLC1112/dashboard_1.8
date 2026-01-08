import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_20_inside_Obj';



// 实现 CL_18 (Container) 库组件逻辑

export function useContainer(props: IProps) {

  const tag = computed(() => props.tag || 'footer');



  const containerClasses = computed(() => {

    const classes = ['p-0-c-20-container'];

    if (props.direction) {

      classes.push(`is-${props.direction}`);

    }

    if (props.fluid) {

      classes.push('is-fluid');

    }

    return classes;

  });



  const containerStyle = computed((): CSSProperties => {

    return {

      boxSizing: 'border-box',

      display: 'block',

    };

  });



  return { tag, containerClasses, containerStyle };

}