// 文件路径: src/U2_components/P_99/P_99_C_1/P_99_C_1_U3_api.ts

// 引入全局 API 实现 (注意路径层级变化)
import { getContractTrendData, FinanceTrendDTO } from '../../../U3_api/P_99/P_99_C_1/P_99_C_1_01_Api';

// 1. 接口定义
export interface IChartResponse extends FinanceTrendDTO {}

// 2. 导出映射对象
export const P_99_C_1_U3_api = {
  fetchData: getContractTrendData
};