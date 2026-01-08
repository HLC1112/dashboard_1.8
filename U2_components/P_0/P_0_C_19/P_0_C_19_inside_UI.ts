import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_19_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    // P_0_E_15 样式定义

    position: 'fixed',

    bottom: '0',

    right: '20px',

    width: '300px',

    height: 'auto',

    zIndex: 1,

    pointerEvents: 'none', // 装饰性插画通常不阻挡交互

  });



  return { componentStyle };

}