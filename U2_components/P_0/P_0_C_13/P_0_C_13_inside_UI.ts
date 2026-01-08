import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_13_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    // P_0_E_10 样式定义

    display: 'flex',

    justifyContent: 'center',

    marginTop: '20px',

    fontSize: '12px',

    color: '#666666',

    zIndex: 2,

    width: '100%', // 确保居中效果在父容器中生效

  });



  return { componentStyle };

}