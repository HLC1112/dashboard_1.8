import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_6_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'relative', // 遵循组件位置统一要求

    zIndex: 2, // P_0_E_5 Z-index definition

    // 实际布局中，该组件通常位于 P_0_C_5 (密码输入组合) 容器内

    // 如果父组件是 relative 布局，absolute 将相对于父组件定位

  });



  return { componentStyle };

}