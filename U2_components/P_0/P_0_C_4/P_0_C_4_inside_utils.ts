import { computed, CSSProperties, Ref } from 'vue';

import { IProps } from './P_0_C_4_inside_Obj';



// 实现 CL_31 (Input) 库组件逻辑

export function useInput(props: IProps, isFocused: Ref<boolean>, hasError: Ref<boolean>) {

  const tag = computed(() => 'input');



  const inputClasses = computed(() => {

    const classes = ['p-0-c-4-input'];

    if (props.size) classes.push(`p-0-c-4-input--${props.size}`);

    if (props.disabled) classes.push('is-disabled');

    return classes;

  });



  const inputStyle = computed((): CSSProperties => {

    // 基础样式 P_0_E_4

    const style: CSSProperties = {

      width: '100%',

      height: '40px',

      borderWidth: '1px',

      borderStyle: 'solid',

      borderRadius: '4px',

      paddingLeft: '10px',

      marginBottom: '20px',

      outline: 'none',

      boxSizing: 'border-box',

      transition: 'border-color 0.2s cubic-bezier(0.645, 0.045, 0.355, 1)',

      color: '#000000', // 默认字体颜色

      fontSize: '14px',

    };



    // 动态样式逻辑

    if (hasError.value) {

      // 错误状态：红框

      style.borderColor = '#FF4D4F';

    } else if (isFocused.value) {

      // 聚焦状态：蓝框 (P_0_E_4 Note: 聚焦时边框变蓝)

      style.borderColor = '#1890FF'; // 品牌色/常用蓝色

      style.boxShadow = '0 0 0 2px rgba(24, 144, 255, 0.2)'; // 可选：增加聚焦光晕

    } else {

      // 默认状态

      style.borderColor = '#D9D9D9';

    }



    return style;

  });



  return { tag, inputClasses, inputStyle };

}