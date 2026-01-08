/**
 * P_5_C_2 组件控制逻辑
 */

import { useHeaderData } from './P_5_C_2_U4_store';

/**
 * 组件控制逻辑 Hook
 */
export function useControl() {
  // 从 store 获取头部数据
  const { headerData } = useHeaderData();

  return {
    headerData
  };
}