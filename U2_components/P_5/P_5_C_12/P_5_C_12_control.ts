/**
 * P_5_C_12 组件控制逻辑
 */

import { useProgressData } from './P_5_C_12_U4_store';

/**
 * 组件控制逻辑 Hook
 */
export function useControl() {
  // 从 store 获取进度数据
  const { progressData } = useProgressData();

  return {
    progressData
  };
}