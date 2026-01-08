/**
 * P_5_C_3 组件 DTO 定义
 * 标签页数据传输对象
 */

/**
 * 标签页选项 DTO
 */
export interface TabOptionDTO {
    label: string;
    value: string;
    icon?: string;
    disabled?: boolean;
}

/**
 * 激活标签状态 DTO
 */
export interface ActiveTabDTO {
    value: string;
}
