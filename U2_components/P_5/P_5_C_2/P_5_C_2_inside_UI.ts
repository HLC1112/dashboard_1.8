import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_5_C_2_inside_Obj';

export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',   // 绝对定位
    top: '50px',           // 导航栏下方
    left: '0',
    width: '100%',
    height: '60px',
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid #E8E8E8',
    zIndex: 999,
  });

  const headerContainerStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: '16px 24px',
    height: '100%',
  };

  // 标题样式
  const titleStyle: CSSProperties = {
    fontSize: '20px',
    fontWeight: 600,
    color: 'rgba(0,0,0,0.85)',
    margin: '0',
  };

  // 副标题/更新时间样式
  const subTitleStyle: CSSProperties = {
    fontSize: '12px',
    color: 'rgba(0,0,0,0.45)',
    marginLeft: '16px',
  };

  return {
    componentStyle,
    headerContainerStyle,
    titleStyle,
    subTitleStyle,
  };

}