import { reactive, computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_22_inside_Obj';



export function useComponentStyles(props: IProps) {

  const containerClasses = computed(() => ['p-0-c-22-logo-container']);



  const componentStyle = reactive<CSSProperties>({

    position: 'relative', // 配合 Footer 容器的流式或 Flex 布局

    zIndex: 3, // P_0_E_17 Z-index definition

    display: 'flex',

    flexDirection: 'column',

    alignItems: 'center',

    justifyContent: 'center',

    marginBottom: '8px', // P_0_E_17 style

  });



  const textStyle = reactive<CSSProperties>({

    fontSize: '18px', // P_0_E_17 style

    color: '#666666', // P_0_E_17 style

    marginTop: '8px', // 图片与文字的间距

    fontWeight: 'normal',

    lineHeight: '1.2',

  });



  return { componentStyle, textStyle, containerClasses };

}