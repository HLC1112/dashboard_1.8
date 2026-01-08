/**
 * P_5_C_15 组件控制逻辑
 */

import { useAlertData } from './P_5_C_15_U4_store';
import { EventBusHelper, EVENTS } from '../../../U11_event/eventBus';

/**
 * 组件控制逻辑 Hook
 */
export function useControl() {
  // 从 store 获取提醒列表数据
  const { alertList } = useAlertData();

  /**
   * 处理跟进操作
   */
  const handleFollow = (customerId: string) => {
    // 发送跟进操作事件
    EventBusHelper.emit(EVENTS.P5_FOLLOW_ACTION, { customerId });

    console.log('Follow action for customer:', customerId);
  };

  return {
    alertList,
    handleFollow
  };
}