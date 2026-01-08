import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_5_C_6_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '160px', // Offset from previous sibling (P_5_C_5)

    top: '66px',   // Aligned with Global Toolbar

    width: '100px', // From YAML

    height: '32px',

    zIndex: 2,

  });



  const inputWrapperStyle: CSSProperties = {

    width: '100%',

    height: '100%',

    backgroundColor: '#FFFFFF',

    border: '1px solid #D9D9D9',

    borderRadius: '4px', // From YAML

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'space-between',

    padding: '0 8px',

    cursor: 'pointer',

    fontSize: '14px',

  };



  const textStyle: CSSProperties = {

    color: 'rgba(0,0,0,0.65)',

    whiteSpace: 'nowrap',

    overflow: 'hidden',

  };



  const iconStyle: CSSProperties = {

    fontSize: '12px',

    marginLeft: '4px',

  };



  const pickerPanelStyle: CSSProperties = {

    position: 'absolute',

    top: '36px',

    left: '0',

    width: '120px',

    backgroundColor: '#FFF',

    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',

    borderRadius: '4px',

    padding: '4px 0',

    zIndex: 10,

  };



  const presetItemStyle: CSSProperties = {

    padding: '5px 12px',

    cursor: 'pointer',

    fontSize: '14px',

    color: '#333',

    transition: 'background 0.3s',

  };



  return {

    componentStyle,

    inputWrapperStyle,

    textStyle,

    iconStyle,

    pickerPanelStyle,

    presetItemStyle,

  };

}