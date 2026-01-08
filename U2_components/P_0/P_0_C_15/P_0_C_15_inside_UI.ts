import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_15_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    // P_0_E_12 样式定义

    margin: '0 5px',

    color: '#CCCCCC',

    zIndex: 3,

    // 作为一个文本分隔点，它通常是内联显示

    display: 'inline-block',

    fontSize: '12px', // 继承或显式设定，保持与周围链接一致

    lineHeight: '1',

  });



  return { componentStyle };

}