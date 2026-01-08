/**
 * P_5_C_4 组件控制逻辑
 */

import { setLoading } from './P_5_C_4_U4_store';
import { EventBusHelper, EVENTS } from '../../../U11_event/eventBus';
import type { SearchCriteriaDTO } from '../../../U13_DTO/P_5/P_5_C_4_DTO';

/**
 * 组件控制逻辑 Hook
 */
export function useControl() {
  /**
   * 处理搜索
   */
  const handleSearch = (criteria: SearchCriteriaDTO) => {
    // 发送搜索事件
    EventBusHelper.emit(EVENTS.P5_GLOBAL_SEARCH, criteria);

    // 设置加载状态
    setLoading('briefing', true);

    // 模拟加载完成
    setTimeout(() => {
      setLoading('briefing', false);
    }, 1000);

    console.log('Global search triggered:', criteria);
  };

  return {
    handleSearch
  };
}