import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_8_inside_Obj';



// CL_9 Button 库组件逻辑实现

export function useButton(props: IProps) {

  const tag = computed(() => 'button');



  const buttonClasses = computed(() => {

    const classes = ['p-0-c-8-button'];

    if (props.type) {

      classes.push(`p-0-c-8-button--${props.type}`);

    }

    if (props.size) {

      classes.push(`p-0-c-8-button--${props.size}`);

    }

    if (props.loading) {

      classes.push('is-loading');

    }

    if (props.disabled) {

      classes.push('is-disabled');

    }

    return classes;

  });



  const buttonStyle = computed((): CSSProperties => {

    // 结合 P_0_E_7 的样式定义

    const style: CSSProperties = {

      width: '100%',

      height: '40px',

      backgroundColor: '#0056D2', // 品牌色

      color: '#FFFFFF',

      borderRadius: '4px',

      border: 'none',

      fontSize: '14px',

      cursor: (props.disabled || props.loading) ? 'not-allowed' : 'pointer',

      display: 'flex',

      alignItems: 'center',

      justifyContent: 'center',

      transition: 'all 0.3s ease',

    };



    return style;

  });



  return { tag, buttonClasses, buttonStyle };

}