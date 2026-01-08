import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_5_C_8_inside_Obj';



export function useComponentStyles(props: IProps) {

  // P_5_E_7 样式

  const componentStyle = reactive<CSSProperties>({

    background: '#FFF',

    padding: '12px',

    border: '1px solid #F0F0F0',

    borderRadius: '2px',

    display: 'flex',

    flexDirection: 'column',

    justifyContent: 'space-between',

    cursor: 'pointer',

    transition: 'all 0.3s',

    zIndex: 2,

    // 假设在 Grid 布局中，这里不需要绝对定位，由父容器控制

    // 若必须绝对定位，请解开下行注释并设置坐标

    // position: 'absolute', 

  });



  const headerStyle: CSSProperties = {

    display: 'flex',

    justifyContent: 'space-between',

    alignItems: 'center',

    marginBottom: '8px',

  };



  const labelStyle: CSSProperties = {

    fontSize: '14px',

    color: 'rgba(0,0,0,0.45)',

  };



  const iconContainerStyle: CSSProperties = {

    width: '16px',

    height: '16px',

  };



  const valueStyle: CSSProperties = {

    fontSize: '24px',

    fontWeight: 500,

    color: 'rgba(0,0,0,0.85)',

    marginBottom: '8px',

    whiteSpace: 'nowrap',

    overflow: 'hidden',

    textOverflow: 'ellipsis',

  };



  const footerStyle: CSSProperties = {

    borderTop: '1px solid #f0f0f0',

    paddingTop: '8px',

    display: 'flex',

    alignItems: 'center',

    fontSize: '12px',

  };



  const trendLabelStyle: CSSProperties = {

    color: 'rgba(0,0,0,0.45)',

    marginRight: '8px',

  };



  return {

    componentStyle,

    headerStyle,

    labelStyle,

    iconContainerStyle,

    valueStyle,

    footerStyle,

    trendLabelStyle,

  };

}