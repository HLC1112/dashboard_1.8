import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_1_inside_Obj';



// 实现 CL_62 (Text) 库组件逻辑

export function useText(props: IProps) {

  const tag = computed(() => 'div'); // 或 h1, span 等



  const textClasses = computed(() => {

    const classes = ['p-0-c-1-text'];

    

    // Behavior B-001: ON LOAD, TRIGGER CSS animation 'slideInDown'

    if (props.animateOnLoad !== false) {

      classes.push('slide-in-down');

    }

    

    if (props.type) classes.push(`text--${props.type}`);

    if (props.size) classes.push(`text--${props.size}`);

    if (props.truncated) classes.push('is-truncated');

    

    return classes;

  });



  const textStyle = computed((): CSSProperties => {

    // 对应 P_0_E_1 的排版样式

    return {

      textAlign: 'center',

      fontSize: '24px',

      fontWeight: 'bold',

      color: '#1890FF',

      // 确保文字内容可交互

      pointerEvents: 'auto', 

      margin: 0,

    };

  });



  return { tag, textClasses, textStyle };

}