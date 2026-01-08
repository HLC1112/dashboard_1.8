import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_20_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    // P_0_C_20 作为页脚的逻辑包裹层

    // 实际的固定定位(fixed)样式由子组件 P_0_C_21 (P_0_E_16) 承担

    // 此处仅作为文档流中的占位或逻辑分组，不应影响页面主布局

    width: '100%',

    pointerEvents: 'none', // 自身不阻挡交互，内部子组件需开启 pointer-events: auto

  });



  return { componentStyle };

}