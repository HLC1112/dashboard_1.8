/**
 * P_5_C_12 组件 DTO 定义
 * 进度数据传输对象
 */

/**
 * 进度数据 DTO
 */
export interface ProgressDataDTO {
    target: number;
    completed: number;
    percentage?: number;
    label?: string;
}
