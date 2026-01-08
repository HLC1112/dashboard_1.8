import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_5_C_3_inside_Obj';

export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',   // 绝对定位
    top: '110px',          // 页面标题下方
    left: '0',
    width: '100%',
    height: '48px',
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid #E8E8E8',
    zIndex: 998,
    boxSizing: 'border-box',  // 确保border包含在height内
  });

  const tabsContainerStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    height: '100%',
    padding: '0 24px',
  };

  const tabItemStyle: CSSProperties = {
    padding: '0 16px',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '14px',
    color: 'rgba(0,0,0,0.65)',
    position: 'relative',
    transition: 'color 0.3s',
  };

  const activeTabStyle: CSSProperties = {
    color: '#1890FF',
    fontWeight: 500,
  };

  const activeLineStyle: CSSProperties = {
    position: 'absolute',
    bottom: '0',
    left: '0',
    width: '100%',
    height: '2px',
    backgroundColor: '#1890FF',
  };

  return {
    componentStyle,
    tabsContainerStyle,
    tabItemStyle,
    activeTabStyle,
    activeLineStyle,
  };

}
