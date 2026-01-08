import { reactive, ref } from 'vue';

import { IProps } from './P_0_C_3_inside_Obj';



export function useControl(props: IProps, emit: any) {

  // 表单数据模型

  const formData = reactive({

    account: '',

    password: '',

    code: '', // 预留给验证码模式

  });



  const loading = ref(false);



  const handleSubmit = async () => {

    // 简单的非空校验

    if (!formData.account) {

      // 实际项目中可能触发 P_0_C_4 的 errorMessage

      console.warn('账号不能为空');

      return;

    }



    if (props.loginType === 'account' && !formData.password) {

      console.warn('密码不能为空');

      return;

    }



    // 设置加载状态

    loading.value = true;



    // 触发提交事件

    emit('submit', { ...formData });



    // 模拟异步处理结束（实际应由父组件或 API 回调控制 loading）

    setTimeout(() => {

      loading.value = false;

    }, 1000);

  };



  return {

    formData,

    loading,

    handleSubmit,

  };

}