import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_8_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'relative', // 遵循组件位置要求

    zIndex: 2,

    // 如果有具体的坐标信息可以在此添加，目前根据 layoutStyle 动态控制或由父级决定

  });



  return { componentStyle };

}