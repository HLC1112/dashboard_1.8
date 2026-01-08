/**
 * P_5_C_13 组件控制逻辑
 */

import { useSummaryData } from './P_5_C_13_U4_store';
import { EventBusHelper, EVENTS } from '../../../U11_event/eventBus';
import type { SummaryListItemDTO } from '../../../U13_DTO/P_5/P_5_C_13_DTO';

/**
 * 组件控制逻辑 Hook
 */
export function useControl() {
  // 从 store 获取汇总列表数据
  const { summaryList } = useSummaryData();

  /**
   * 处理行点击
   */
  const handleRowClick = (row: SummaryListItemDTO) => {
    // 发送汇总项点击事件
    EventBusHelper.emit(EVENTS.P5_SUMMARY_CLICK, {
      id: row.id,
      category: row.category
    });

    console.log('Summary row clicked:', row);
  };

  return {
    summaryList,
    handleRowClick
  };
}