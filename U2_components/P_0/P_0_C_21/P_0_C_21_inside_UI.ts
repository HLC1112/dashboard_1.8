import { reactive, CSSProperties, watchEffect } from 'vue';

import { IProps } from './P_0_C_21_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    // P_0_E_16 样式定义

    // position: fixed 逻辑结合 props.fixed 处理

    left: '50%',

    transform: 'translateX(-50%)',

    textAlign: 'center',

    zIndex: 2,

    display: 'flex',

    flexDirection: 'column', // 垂直排列 Logo 和 Text

    alignItems: 'center',

    justifyContent: 'center',

    width: 'auto', // 宽度自适应内容

  });



  watchEffect(() => {

    if (props.fixed !== false) {

      componentStyle.position = 'fixed';

      componentStyle.bottom = '40px';

    } else {

      componentStyle.position = 'static';

      componentStyle.transform = 'none';

      componentStyle.marginBottom = '40px';

    }

  });



  return { componentStyle };

}