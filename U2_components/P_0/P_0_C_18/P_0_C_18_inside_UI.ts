import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_18_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    // P_0_E_14 样式定义

    position: 'fixed',

    bottom: '0',

    left: '20px',

    width: '300px',

    height: 'auto',

    zIndex: 1,

    // pointerEvents: 'none', // 通常装饰插画不阻挡交互，但如果有视差可能需要根据设计决定

    pointerEvents: 'none',

  });



  return { componentStyle };

}