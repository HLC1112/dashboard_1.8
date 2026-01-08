/**
 * P_5_C_4 组件 DTO 定义
 * 全局搜索数据传输对象
 */

/**
 * 搜索条件 DTO
 */
export interface SearchCriteriaDTO {
    scope: string;
    dateRange: string[];
    keyword?: string;
    filters?: Record<string, any>;
}
