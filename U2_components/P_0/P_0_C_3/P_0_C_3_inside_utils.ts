import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_3_inside_Obj';



// 实现 CL_28 (Form) 库组件逻辑

export function useForm(props: IProps) {

  const tag = computed(() => 'form');



  const formClasses = computed(() => {

    const classes = ['p-0-c-3-form'];

    if (props.layout) classes.push(`p-0-c-3-form--${props.layout}`);

    if (props.size) classes.push(`p-0-c-3-form--${props.size}`);

    return classes;

  });



  const formStyle = computed((): CSSProperties => {

    return {

      // 默认垂直布局

      display: 'flex',

      flexDirection: props.layout === 'inline' ? 'row' : 'column',

      gap: '0px', // 间距主要由子组件 margin 控制

      width: '100%',

    };

  });



  return { tag, formClasses, formStyle };

}