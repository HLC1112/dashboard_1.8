import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_5_C_4_inside_Obj';

export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',   // 绝对定位
    top: '100px',          // 标签页下方 (110 + 48 = 158)
    left: '0',
    width: '100%',
    height: '60px',        // 固定高度，不用minHeight
    padding: '10px 24px',  // 减小padding
    borderBottom: '1px solid #E8E8E8',  // 底部边框
    zIndex: 997,
    boxSizing: 'border-box',
    display: 'flex',       // 使用flex布局
    alignItems: 'center',  // 垂直居中
    gap: '16px',          // 子元素间距
	
  });

  return {
    componentStyle,
  };

}
