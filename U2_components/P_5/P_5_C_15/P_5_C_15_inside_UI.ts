// P_5_C_15_inside_UI.ts

import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_5_C_15_inside_Obj';

export function useComponentStyles(props: IProps) {
    // 数据行 - 右列 - 客户提醒
    const componentStyle = reactive<CSSProperties>({
        position: 'absolute',
        top: '906px',          // 修改：390 + 500 + 16
        // Left = 20 + 2*宽 + 24
        left: 'calc(20px + 2 * ((100% - 64px) / 3) + 24px)',
        width: 'calc((100% - 64px) / 3)',
        height: '800px',       // 修改：统一高度 800px
        backgroundColor: '#FFFFFF',
        borderRadius: '4px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        padding: '16px',
        boxSizing: 'border-box',
        zIndex: 10,
        overflow: 'hidden',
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

    const listContainerStyle: CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        maxHeight: 'calc(100% - 60px)', // 自动适配
        overflow: 'auto',
    };

    const itemStyle: CSSProperties = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px', // 增加内边距
        borderRadius: '4px',
        border: '1px solid #E8E8E8',
        transition: 'all 0.3s',
        backgroundColor: '#FAFAFA', // 增加轻微背景
    };

    const itemInfoStyle: CSSProperties = {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px', // 增加间距
    };

    const customerNameStyle: CSSProperties = {
        fontSize: '15px', // 稍微调大字体
        fontWeight: 500,
        color: 'rgba(0,0,0,0.85)',
    };

    const buttonStyle: CSSProperties = {
        padding: '6px 16px',
        fontSize: '12px',
        color: '#1890FF',
        border: '1px solid #1890FF',
        borderRadius: '4px',
        backgroundColor: '#FFFFFF',
        cursor: 'pointer',
        transition: 'all 0.3s',
        whiteSpace: 'nowrap',
    };

    const emptyStyle: CSSProperties = {
        textAlign: 'center',
        padding: '40px 0',
        color: 'rgba(0,0,0,0.25)',
        fontSize: '14px',
    };

    return {
        componentStyle,
        headerStyle,
        titleStyle,
        listContainerStyle,
        itemStyle,
        itemInfoStyle,
        customerNameStyle,
        buttonStyle,
        emptyStyle,
    };
}