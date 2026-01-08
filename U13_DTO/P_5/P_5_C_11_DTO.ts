/**
 * P_5_C_11 组件 DTO 定义
 * 漏斗图数据传输对象
 */

/**
 * 漏斗数据项 DTO
 */
export interface FunnelDataItemDTO {
    name: string;
    value: number;
    color?: string;
}

/**
 * 漏斗数据 DTO
 */
export interface FunnelDataDTO {
    items: FunnelDataItemDTO[];
    total?: number;
}
