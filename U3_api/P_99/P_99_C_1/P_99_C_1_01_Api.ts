// 文件路径: src/U3_api/P_99/P_99_C_1/P_99_C_1_01_Api.ts

// 1. 定义 DTO
export interface FinanceTrendDTO {
  dates: string[];
  values: number[];
}

// 2. 具体的请求实现(模拟后端)
export const getContractTrendData = async (): Promise<FinanceTrendDTO> => {
	// 真实场景：return axios.get('/api/finance/trend');
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        dates: ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05'],
        values: [5400, 12000, 8900, 15000, 21000] 
      });
    }, 800);// 模拟 0.8s 网络延迟
  });
};