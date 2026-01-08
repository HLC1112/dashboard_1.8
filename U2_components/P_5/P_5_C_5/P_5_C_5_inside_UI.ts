import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_5_C_5_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    position: 'absolute',

    left: '16px', // Positioning within the toolbar/filter area

    top: '66px',

    width: '120px', // YAML defined width

    height: '32px',

    zIndex: 2,

  });



  const triggerStyle: CSSProperties = {

    width: '100%',

    height: '100%',

    backgroundColor: '#FFFFFF',

    border: '1px solid #D9D9D9',

    borderRadius: '4px',

    display: 'flex',

    alignItems: 'center',

    justifyContent: 'space-between',

    padding: '0 8px',

    cursor: 'pointer',

    userSelect: 'none',

  };



  const textStyle: CSSProperties = {

    fontSize: '14px',

    color: 'rgba(0,0,0,0.65)',

    whiteSpace: 'nowrap',

    overflow: 'hidden',

    textOverflow: 'ellipsis',

  };



  const iconStyle: CSSProperties = {

    fontSize: '10px',

    color: 'rgba(0,0,0,0.25)',

    transform: 'scale(0.8)',

  };



  const dropdownStyle: CSSProperties = {

    position: 'absolute',

    top: '36px',

    left: '0',

    width: '100%',

    backgroundColor: '#FFFFFF',

    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',

    borderRadius: '4px',

    padding: '4px 0',

    zIndex: 10, // Ensure it floats above other elements

  };



  const optionStyle: CSSProperties = {

    padding: '5px 12px',

    fontSize: '14px',

    color: 'rgba(0,0,0,0.65)',

    cursor: 'pointer',

    transition: 'background 0.3s',

  };



  return {

    componentStyle,

    triggerStyle,

    textStyle,

    iconStyle,

    dropdownStyle,

    optionStyle,

  };

}