import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_14_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'relative', // 适应文档流或 Flex 布局

    zIndex: 3, // P_0_E_11 Z-index definition

    display: 'inline-flex',

    alignItems: 'center',

    justifyContent: 'center',

  });



  return { componentStyle };

}