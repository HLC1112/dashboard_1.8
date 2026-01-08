/**
 * P_5_C_7 组件控制逻辑
 */

import { useBriefingData, useLoadingState } from './P_5_C_7_U4_store';

/**
 * 简报卡片项接口
 */
export interface IBriefingItem {
  label: string;
  value: number | string;
  trend: number;
}

/**
 * 组件控制逻辑 Hook
 */
export function useControl() {
  // 从 store 获取数据
  const { briefingList } = useBriefingData();
  const { loadingState } = useLoadingState();

  /**
   * 处理卡片点击
   */
  const handleCardClick = (item: IBriefingItem) => {
    console.log('Clicked card:', item.label);
    // 可以导航到详情页或执行其他操作
  };

  return {
    briefingList,
    loadingState,
    handleCardClick
  };
}