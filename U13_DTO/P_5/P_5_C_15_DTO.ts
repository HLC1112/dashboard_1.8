/**
 * P_5_C_15 组件 DTO 定义
 * 提醒列表数据传输对象
 */

/**
 * 提醒项 DTO
 */
export interface AlertItemDTO {
    customerId: string;
    customerName: string;
    daysUncontacted: number;
    priority?: 'low' | 'medium' | 'high';
    lastContactDate?: string;
}

/**
 * 提醒列表 DTO
 */
export interface AlertListDTO {
    items: AlertItemDTO[];
    total?: number;
}
