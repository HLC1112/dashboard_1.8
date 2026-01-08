import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_5_C_16_inside_Obj';



export function useComponentStyles(props: IProps) {

  // Container for the tag

  const componentStyle = reactive<CSSProperties>({

    display: 'inline-block',

    zIndex: 2, // From YAML

  });



  // Base style for P_5_E_15

  const tagBaseStyle: CSSProperties = {

    fontSize: '14px',

    padding: '4px 8px',

    borderRadius: '4px',

    border: '1px solid currentColor',

    backgroundColor: '#FFF', // Assuming outlined tag style usually

    display: 'inline-flex',

    alignItems: 'center',

    justifyContent: 'center',

    whiteSpace: 'nowrap',

  };



  return {

    componentStyle,

    tagBaseStyle,

  };

}