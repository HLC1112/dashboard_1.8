/**
 * P_5_C_9 组件控制逻辑
 */

import { useChartData } from './P_5_C_9_U4_store';

/**
 * 组件控制逻辑 Hook
 */
export function useControl() {
  // 从 Store 获取图表数据
  const { chartData } = useChartData();

  return {
    chartData
  };
}