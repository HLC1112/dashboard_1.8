import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_11_inside_Obj';



export function useComponentStyles(props: IProps) {

  // P_0_E_9: 验证码登录按钮

  const elementStyle = reactive<CSSProperties>({

    width: '100%',

    height: '40px',

    backgroundColor: '#FFFFFF',

    border: '1px solid #D9D9D9',

    color: '#666666',

    borderRadius: '4px',

    fontSize: '14px',

    zIndex: 2,

    cursor: 'pointer', // 增加手型光标以符合按钮交互

    display: 'flex',

    justifyContent: 'center',

    alignItems: 'center',

  });



  return { elementStyle };

}