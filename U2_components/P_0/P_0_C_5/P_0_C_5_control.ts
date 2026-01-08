import { ref } from 'vue';

import { IProps } from './P_0_C_5_inside_Obj';



export function useControl(props: IProps, emit: any) {

  // 管理密码显示/隐藏状态

  // 默认为 false (密文)

  const showPassword = ref(false);



  // B-004: ON CLICK, TOGGLE P_0_C_6 type between 'password' and 'text'.

  const handleToggle = () => {

    showPassword.value = !showPassword.value;

  };



  // 透传 P_0_C_6 的输入值更新到父组件

  const handleUpdateValue = (val: string) => {

    emit('update:modelValue', val);

  };



  return {

    showPassword,

    handleToggle,

    handleUpdateValue,

  };

}