import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_7_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    right: '10px',

    top: '10px',

    zIndex: 3,

    cursor: 'pointer',

    width: '20px', // Assumed size based on context

    height: '20px',

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'center',

  });



  return { componentStyle };

}