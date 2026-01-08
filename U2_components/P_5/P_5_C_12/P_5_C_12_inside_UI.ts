// P_5_C_12_inside_UI.ts

import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_5_C_12_inside_Obj';

export function useComponentStyles(props: IProps) {
    // 图表行 - 右列 - 进度图
    const componentStyle = reactive<CSSProperties>({
        position: 'absolute',
        top: '390px',                    // 修改：与 C_9 对齐
        // Left = 左边距(20) + 2个卡片宽 + 2个间距(24)
        left: 'calc(20px + 2 * ((100% - 64px) / 3) + 24px)', 
        width: 'calc((100% - 64px) / 3)',
        height: '500px',                  // 修改：统一高度 500px
        backgroundColor: '#FFFFFF',
        borderRadius: '4px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        padding: '16px',
        boxSizing: 'border-box',
        zIndex: 10,
    });

    const headerStyle: CSSProperties = {
        marginBottom: '16px',
        paddingBottom: '12px',
        borderBottom: '1px solid #E8E8E8',
    };

    const titleStyle: CSSProperties = {
        fontSize: '16px',
        fontWeight: 500,
        color: 'rgba(0,0,0,0.85)',
    };

    // 增加 flex 布局使内容垂直居中
    const contentStyle: CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        gap: '32px', // 增加间距以适配更高的卡片
        height: 'calc(100% - 50px)',
        justifyContent: 'center',
    };

    const chartContainerStyle: CSSProperties = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    };

    const centerTextStyle: CSSProperties = {
        position: 'absolute',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    };

    const percentageStyle: CSSProperties = {
        fontSize: '32px',
        fontWeight: 600,
        color: '#1890FF',
    };

    const labelStyle: CSSProperties = {
        fontSize: '12px',
        color: 'rgba(0,0,0,0.45)',
    };

    const infoContainerStyle: CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        padding: '0 20px',
    };

    const infoItemStyle: CSSProperties = {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '8px 0',
        borderBottom: '1px dashed #f0f0f0', // 增加分割线优化视觉
    };

    const amountStyle: CSSProperties = {
        fontSize: '14px',
        fontWeight: 500,
        color: 'rgba(0,0,0,0.85)',
    };

    const completedAmountStyle: CSSProperties = {
        fontSize: '14px',
        fontWeight: 500,
        color: '#52C41A',
    };

    return {
        componentStyle,
        headerStyle,
        titleStyle,
        contentStyle,
        chartContainerStyle,
        centerTextStyle,
        percentageStyle,
        labelStyle,
        infoContainerStyle,
        infoItemStyle,
        amountStyle,
        completedAmountStyle,
    };
}