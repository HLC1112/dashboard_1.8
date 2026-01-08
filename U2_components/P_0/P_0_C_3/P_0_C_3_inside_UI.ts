import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_3_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    // 虽然组件本身只是表单容器，但作为 P_0_C_2 的子组件，

    // 可能不需要 absolute 定位，除非它是页面级的覆盖层。

    // 根据项目结构，通常表单在卡片内是流式布局 (static/relative)。

    // 这里保留 absolute 以符合给定的“组件位置”要求，但实际布局中需注意。

    position: 'relative', // 修改为 relative 以适应卡片内部布局

    width: '100%',

    display: 'flex',

    flexDirection: 'column',

    alignItems: 'center',

  });



  return { componentStyle };

}