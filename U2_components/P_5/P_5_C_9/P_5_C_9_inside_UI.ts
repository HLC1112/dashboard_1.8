// P_5_C_9_inside_UI.ts

import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_5_C_9_inside_Obj';

export function useComponentStyles(props: IProps) {
    // 图表行 - 左列 - 折线图
    const componentStyle = reactive<CSSProperties>({
        position: 'absolute',
        top: '390px',                    // 修改：避开 C_7 底部
        left: '20px',
        width: 'calc((100% - 64px) / 3)', // 修改：减去左右边距(40)和两个间隙(24)
        height: '500px',                  // 修改：统一高度 500px
        backgroundColor: '#FFFFFF',
        borderRadius: '4px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        padding: '16px',
        boxSizing: 'border-box',
        zIndex: 10,
    });

    const cardHeaderStyle: CSSProperties = {
        marginBottom: '16px',
        paddingBottom: '12px',
        borderBottom: '1px solid #E8E8E8',
    };

    const titleStyle: CSSProperties = {
        fontSize: '16px',
        fontWeight: 500,
        color: 'rgba(0,0,0,0.85)',
    };

    const cardBodyStyle: CSSProperties = {
        height: 'calc(100% - 50px)', // 适配新高度
        width: '100%',
    };

    return {
        componentStyle,
        cardHeaderStyle,
        titleStyle,
        cardBodyStyle,
    };
}