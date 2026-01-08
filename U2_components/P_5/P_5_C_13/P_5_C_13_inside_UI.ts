// P_5_C_13_inside_UI.ts

import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_5_C_13_inside_Obj';

export function useComponentStyles(props: IProps) {
    // 数据行 - 左列 - 数据汇总表
    const componentStyle = reactive<CSSProperties>({
        position: 'absolute',
        top: '906px',          // 修改：390(Top1) + 500(H1) + 16(Gap)
        left: '20px',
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
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '16px',
        paddingBottom: '12px',
        borderBottom: '1px solid #E8E8E8',
    };

    const titleStyle: CSSProperties = {
        fontSize: '16px',
        fontWeight: 500,
        color: 'rgba(0,0,0,0.85)',
    };

    const extraStyle: CSSProperties = {
        fontSize: '14px',
        color: '#1890FF',
        cursor: 'pointer',
    };

    const headerIconStyle: CSSProperties = {
        width: '20px',
        height: '20px',
        marginRight: '8px',
    };

    const cardBodyStyle: CSSProperties = {
        overflow: 'auto',
        maxHeight: 'calc(100% - 60px)', // 自动适配 800px 高度
    };

    const tableHeaderStyle: CSSProperties = {
        display: 'flex',
        padding: '12px 0',
        borderBottom: '1px solid #E8E8E8',
        fontWeight: 500,
        color: 'rgba(0,0,0,0.85)',
        backgroundColor: '#FAFAFA', // 增加背景色区分表头
    };

    const rowStyle: CSSProperties = {
        display: 'flex',
        padding: '12px 0',
        borderBottom: '1px solid #F0F0F0',
        cursor: 'pointer',
        transition: 'background 0.3s',
    };

    const cellStyle: CSSProperties = {
        fontSize: '14px',
        color: 'rgba(0,0,0,0.65)',
        padding: '0 8px', // 增加内边距
    };

    const headerCellStyle: CSSProperties = {
        fontSize: '14px',
        fontWeight: 500,
        color: 'rgba(0,0,0,0.85)',
        padding: '0 8px',
    };

    const emptyStyle: CSSProperties = {
        textAlign: 'center',
        padding: '40px 0',
        color: 'rgba(0,0,0,0.25)',
        fontSize: '14px',
    };

    return {
        componentStyle,
        cardHeaderStyle,
        titleStyle,
        extraStyle,
        headerIconStyle,
        cardBodyStyle,
        tableHeaderStyle,
        rowStyle,
        cellStyle,
        headerCellStyle,
        emptyStyle,
    };
}