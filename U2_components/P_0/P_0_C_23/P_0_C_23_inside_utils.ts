import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_23_inside_Obj';



// 实现 CL_62 (Text) 库组件逻辑

export function useText(props: IProps) {

  const tag = computed(() => 'span'); // 或 div, p



  const textClasses = computed(() => {

    const classes = ['p-0-c-23-text'];

    if (props.type) classes.push(`text--${props.type}`);

    if (props.size) classes.push(`text--${props.size}`);

    if (props.truncated) classes.push('is-truncated');

    return classes;

  });



  const textStyle = computed((): CSSProperties => {

    // 结合 P_0_E_18 的样式定义

    return {

      fontSize: '12px',

      color: '#999999',

      lineHeight: '1.5',

      textAlign: 'center',

    };

  });



  return { tag, textClasses, textStyle };

}