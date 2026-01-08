import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_6_inside_Obj';



// 实现 CL_31 (Input) 库组件逻辑

export function useInput(props: IProps) {

  const tag = computed(() => 'input');



  // 计算 input 的 type 属性

  // Behavior B-003 & B-004: 初始为 password，根据 showPassword 切换

  const inputType = computed(() => {

    return props.showPassword ? 'text' : 'password';

  });



  const inputClasses = computed(() => {

    const classes = ['p-0-c-6-input'];

    if (props.size) classes.push(`p-0-c-6-input--${props.size}`);

    if (props.disabled) classes.push('is-disabled');

    return classes;

  });



  const inputStyle = computed((): CSSProperties => {

    // 结合 P_0_E_5 的样式定义

    const style: CSSProperties = {

      width: '100%',

      height: '40px',

      border: '1px solid #D9D9D9',

      borderRadius: '4px',

      paddingLeft: '10px',

      marginBottom: '20px',

      outline: 'none',

      transition: 'border-color 0.2s',

      boxSizing: 'border-box', // 确保 padding 不撑大 width

    };

    

    return style;

  });



  return { tag, inputClasses, inputStyle, inputType };

}