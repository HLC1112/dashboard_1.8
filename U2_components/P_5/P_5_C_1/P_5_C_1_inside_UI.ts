import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_5_C_1_inside_Obj';

export function useComponentStyles(props: IProps) {

  // P_5_E_1 Global Top Bar Style - 固定在顶部
  const componentStyle = reactive<CSSProperties>({
    position: 'fixed',      // 固定定位，不随页面滚动
    top: '0',
    left: '0',
    width: '100%',
    height: '50px',
    backgroundColor: '#001529',
    color: '#FFFFFF',
    zIndex: 1000,           // 最高层级
    display: 'flex',
    alignItems: 'center',
    padding: '0 24px',
    boxSizing: 'border-box',
    boxShadow: '0 1px 4px rgba(0,21,41,0.08)',
  });

  const brandStyle: CSSProperties = {
    fontSize: '18px',
    fontWeight: 'bold',
    marginRight: '40px',
    color: '#FFFFFF',
  };

  const menuContainerStyle: CSSProperties = {
    flex: 1,
    display: 'flex',
    height: '100%',
  };

  const menuItemStyle: CSSProperties = {
    padding: '0 20px',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    fontSize: '14px',
    color: 'rgba(255,255,255,0.65)',
    transition: 'color 0.3s, background 0.3s',
  };

  const activeMenuItemStyle: CSSProperties = {
    color: '#FFFFFF',
    backgroundColor: '#1890FF',
  };

  const rightSectionStyle: CSSProperties = {
    marginLeft: 'auto',
    display: 'flex',
    alignItems: 'center',
  };

  const userInfoStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
  };

  const userNameStyle: CSSProperties = {
    marginRight: '12px',
    fontSize: '14px',
    color: '#FFFFFF',
  };

  // P_5_E_16 Avatar Style
  const avatarStyle: CSSProperties = {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '1px solid rgba(255,255,255,0.2)',
  };

  return {
    componentStyle,
    brandStyle,
    menuContainerStyle,
    menuItemStyle,
    activeMenuItemStyle,
    rightSectionStyle,
    userInfoStyle,
    userNameStyle,
    avatarStyle,
  };

}