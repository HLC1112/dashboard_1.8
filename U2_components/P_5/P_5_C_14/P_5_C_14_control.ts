/**
 * P_5_C_14 组件控制逻辑
 */

import { useRankingData } from './P_5_C_14_U4_store';
import { EventBusHelper, EVENTS } from '../../../U11_event/eventBus';
import type { RankingUserDTO } from '../../../U13_DTO/P_5/P_5_C_14_DTO';

/**
 * 组件控制逻辑 Hook
 */
export function useControl() {
  // 从 store 获取排名列表数据
  const { rankingList } = useRankingData();

  /**
   * 处理用户点击
   */
  const handleUserClick = (user: RankingUserDTO) => {
    // 发送用户点击事件
    EventBusHelper.emit(EVENTS.P5_USER_CLICK, {
      userId: user.userId,
      name: user.name
    });

    console.log('Ranking user clicked:', user);
  };

  return {
    rankingList,
    handleUserClick
  };
}