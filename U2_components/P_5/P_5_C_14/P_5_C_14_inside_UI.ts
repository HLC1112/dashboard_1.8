// P_5_C_14_inside_UI.ts

import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_5_C_14_inside_Obj';

export function useComponentStyles(props: IProps) {
    // 数据行 - 中列 - 排行榜
    const componentStyle = reactive<CSSProperties>({
        position: 'absolute',
        top: '906px',          // 修改：390 + 500 + 16
        // Left = 20 + 宽 + 12
        left: 'calc(20px + ((100% - 64px) / 3) + 12px)',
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

    const contentContainerStyle: CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        maxHeight: 'calc(100% - 60px)', // 自动适配新高度
        overflow: 'auto',
    };

    const rowStyle: CSSProperties = {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px',
        borderRadius: '4px',
        transition: 'background 0.3s',
        cursor: 'pointer',
        borderBottom: '1px solid #f0f0f0', // 增加分割线
    };

    const avatarStyle: CSSProperties = {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        objectFit: 'cover',
    };

    const infoContainerStyle: CSSProperties = {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    };

    const nameStyle: CSSProperties = {
        fontSize: '14px',
        fontWeight: 500,
        color: 'rgba(0,0,0,0.85)',
    };

    const amountStyle: CSSProperties = {
        fontSize: '12px',
        color: 'rgba(0,0,0,0.45)',
    };

    return {
        componentStyle,
        cardHeaderStyle,
        titleStyle,
        contentContainerStyle,
        rowStyle,
        avatarStyle,
        infoContainerStyle,
        nameStyle,
        amountStyle,
    };
}