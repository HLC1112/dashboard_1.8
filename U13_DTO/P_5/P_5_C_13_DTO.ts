/**
 * P_5_C_13 组件 DTO 定义
 * 汇总列表数据传输对象
 */

/**
 * 汇总列表项 DTO
 */
export interface SummaryListItemDTO {
    id: string;
    category: string;
    count: number;
    amount: string;
    trend?: number;
    icon?: string;
}

/**
 * 汇总列表 DTO
 */
export interface SummaryListDTO {
    items: SummaryListItemDTO[];
    total?: number;
}
