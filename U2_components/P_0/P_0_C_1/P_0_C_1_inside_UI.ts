import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_1_inside_Obj';



export function useComponentStyles(props: IProps) {

  // 对应 P_0_E_1 的布局样式

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    top: '40px',

    left: '0',

    width: '100%', // 宽度100%以支持 text-align: center

    zIndex: 1,

    pointerEvents: 'none', // 避免遮挡下方交互，除非文字本身可点击

  });



  return { componentStyle };

}