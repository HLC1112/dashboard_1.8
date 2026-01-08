// P_5_C_11_inside_UI.ts

import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_5_C_11_inside_Obj';

export function useComponentStyles(props: IProps) {
    // 图表行 - 中列 - 漏斗图
    const componentStyle = reactive<CSSProperties>({
        position: 'absolute',
        top: '390px',                    // 修改：与 C_9 对齐
        // Left = 左边距(20) + 1个卡片宽 + 1个间距(12)
        left: 'calc(20px + ((100% - 64px) / 3) + 12px)', 
        width: 'calc((100% - 64px) / 3)',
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
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: 'calc(100% - 50px)', // 修改：填满剩余空间
        width: '100%',
    };

    const chartContainerStyle: CSSProperties = {
        width: '100%',
        height: '100%', // 修改：跟随父容器高度
    };

    return {
        componentStyle,
        cardHeaderStyle,
        titleStyle,
        cardBodyStyle,
        chartContainerStyle,
    };
}