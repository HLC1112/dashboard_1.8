import { ref, computed } from 'vue';

import { IProps } from './P_0_C_4_inside_Obj';



export function useControl(props: IProps, emit: any) {

  const isFocused = ref(false);

  // 内部验证状态，配合 B-002 行为

  const internalError = ref(false);



  // 综合判断是否存在错误（外部传入 或 内部验证失败）

  const hasError = computed(() => {

    return !!props.errorMessage || internalError.value;

  });



  const handleInput = (event: Event) => {

    const target = event.target as HTMLInputElement;

    // B-002: ON INPUT, RESET border style.

    if (internalError.value) {

      internalError.value = false;

    }

    emit('update:modelValue', target.value);

  };



  const handleFocus = (event: FocusEvent) => {

    isFocused.value = true;

  };



  const handleBlur = (event: FocusEvent) => {

    isFocused.value = false;

    const target = event.target as HTMLInputElement;

    

    // B-002: ON BLUR, IF input.value is EMPTY, THEN SET border-color to 'red'.

    if (!target.value) {

      internalError.value = true;

      // SHOW tip 逻辑通常涉及 UI 显隐，此处通过 errorMessage 或 internalError 驱动样式，

      // 若需显示文本提示，可能需父组件配合或组件内增加元素。

      // 这里主要处理红框逻辑。

    }



    emit('blur', event);

  };



  return {

    handleInput,

    handleFocus,

    handleBlur,

    isFocused,

    hasError

  };

}