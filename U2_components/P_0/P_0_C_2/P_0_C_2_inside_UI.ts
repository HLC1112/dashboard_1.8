import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_2_inside_Obj';



export function useComponentStyles(props: IProps) {

  // P_0_E_2 登录卡片容器样式

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '50%',

    top: '40%',

    transform: 'translate(-50%, -50%)',

    width: '400px',

    padding: '40px',

    background: '#FFFFFF',

    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',

    borderRadius: '4px',

    zIndex: 1,

  });



  // P_0_E_3 卡片标题样式

  const titleStyle = reactive<CSSProperties>({

    fontSize: '16px',

    color: '#333333',

    textAlign: 'center',

    marginBottom: '30px',

    zIndex: 2,

    fontWeight: 'bold', // 通常标题会加粗，根据视觉习惯补充

  });



  return { componentStyle, titleStyle };

}