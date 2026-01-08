import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_5_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'relative', // 关键样式：设置为 relative 以支持 P_0_C_7 (显隐按钮) 的 absolute 定位

    width: '100%',

    marginBottom: '20px', // 配合内部输入框的布局间距

  });



  return { componentStyle };

}