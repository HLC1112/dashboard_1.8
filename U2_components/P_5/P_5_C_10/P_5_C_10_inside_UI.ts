import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_5_C_10_inside_Obj';



export function useComponentStyles(props: IProps) {

  // P_5_C_10 is a child component of P_5_C_9, filling the content area

  const componentStyle = reactive<CSSProperties>({

    width: '100%',

    height: '100%',

    padding: '80px', // P_5_E_9 style from YAML

    boxSizing: 'border-box',

    display: 'flex',

    flexDirection: 'column',

  });



  const chartStyle: CSSProperties = {

    width: '100%',

    height: '100%',

    flex: 1,

  };



  return {

    componentStyle,

    chartStyle,

  };

}