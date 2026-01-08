/**
 * P_5_C_3 组件控制逻辑
 */

import { useTabData, updateTab } from './P_5_C_3_U4_store';
import { EventBusHelper, EVENTS } from '../../../U11_event/eventBus';

/**
 * 组件控制逻辑 Hook
 */
export function useControl() {
  // 从 store 获取标签页数据
  const { activeTab, tabOptions } = useTabData();

  /**
   * 处理标签页切换
   */
  const handleTabChange = (tab: string) => {
    // 更新 store
    updateTab(tab);

    // 发送标签切换事件
    EventBusHelper.emit(EVENTS.P5_TAB_CHANGE, { tab });

    console.log('Tab changed to:', tab);
  };

  return {
    activeTab,
    tabOptions,
    handleTabChange
  };
}