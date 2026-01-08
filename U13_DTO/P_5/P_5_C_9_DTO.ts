/**
 * P_5_C_9 组件 DTO 定义
 * 合同趋势图表数据传输对象
 */

/**
 * 图表数据集 DTO (单条线)
 */
export interface ChartDatasetDTO {
    name: string; // 系列名称，如 '合同目标'
    data: number[]; // 数据点
}

/**
 * 合同趋势数据 DTO (完整图表数据)
 */
export interface ContractTrendDataDTO {
    xAxis: string[]; // X轴标签
    datasets: ChartDatasetDTO[]; // 多条数据序列
}