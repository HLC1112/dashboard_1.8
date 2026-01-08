import { ref, watch } from 'vue';

import { IProps } from './P_0_C_8_inside_Obj';

import { AuthService } from './P_0_C_8_U10_service';

import { appNavigate } from '../../../U5_router/U5_router';



export function useControl(props: IProps, emit: any) {

  const loading = ref(props.loading || false);

  const disabled = ref(false);



  // 监听外部 props 变化

  watch(() => props.loading, (newVal) => {

    loading.value = newVal;

  });



  const handleClick = async (event: MouseEvent) => {

    if (loading.value || disabled.value) return;



    emit('click', event);

    

    // Behavior B-005: SET 'loading' to true, DISABLE button.

    loading.value = true;

    disabled.value = true;



    try {

      // 模拟调用鉴权服务

      await AuthService.login();

      // 登录成功后的逻辑，这里假设由父组件处理跳转，或者根据业务需求在此跳转

      // emit('success'); 

    } catch (error) {

      // Behavior B-005: ON API ERROR, SET 'loading' to false, SHOW Toast notification.

      console.error('Login Error:', error);

      // 模拟 Toast 提示

      alert('登录失败，请重试');

    } finally {

      loading.value = false;

      disabled.value = false;

    }

  };



  return {

    handleClick,

    loading,

    disabled

  };

}