import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_5_C_7_inside_Obj';

export function useComponentStyles(props: IProps) {

    // 简报卡片容器 - 横向排列8个卡片
    const componentStyle = reactive<CSSProperties>({
        position: 'absolute',
        top: '218px',          // 搜索栏下方 (158 + 60 = 218)
        left: '20px',
        right: '20px',
        width: 'calc(100% - 40px)',
        minHeight: '140px',
        padding: '16px 0',
         backgroundColor: '#FFFFFF',
        zIndex: 996,
    });

    // 网格样式 - 横向8列
    const gridStyle: CSSProperties = {
        display: 'grid',
        gridTemplateColumns: 'repeat(8, 1fr)',  // 8列等宽
        gap: '16px',           // 卡片间距16px
        width: '100%',
    };

    return {
        componentStyle,
        gridStyle,
    };

}
