/**
 * P_5_C_11 组件控制逻辑
 */

import { useFunnelData } from './P_5_C_11_U4_store';

/**
 * 组件控制逻辑 Hook
 */
export function useControl() {
  // 从 store 获取漏斗图数据
  const { funnelData } = useFunnelData();

  return {
    funnelData
  };
}