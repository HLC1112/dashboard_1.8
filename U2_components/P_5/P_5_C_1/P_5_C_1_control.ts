/**
 * P_5_C_1 组件控制逻辑
 * 负责组件内的逻辑编排
 */

import { useUserData, updateActiveMenu } from './P_5_C_1_U4_store';
import { EventBusHelper, EVENTS } from '../../../U11_event/eventBus';
import { appNavigate } from '../../../U5_router/U5_router';

/**
 * 组件控制逻辑 Hook
 */
export function useControl() {
  // 从 store 获取数据
  const { userData, activeMenu } = useUserData();

  /**
   * 处理登出
   */
  const handleLogout = () => {
    // 确认逻辑（可选）
    const confirmed = confirm('确定要退出登录吗？');

    if (confirmed) {
      // 发送登出事件，通知其他组件
      EventBusHelper.emit(EVENTS.P5_USER_LOGOUT, undefined);

      // 导航到登录页面或首页
      // appNavigate('/login');

      console.log('User logged out');
    }
  };

  /**
   * 处理菜单点击
   */
  const handleMenuClick = (key: string) => {
    // 更新 store 中的激活菜单
    updateActiveMenu(key);

    // 发送菜单切换事件
    EventBusHelper.emit(EVENTS.P0_NAVIGATION, { path: key });

    // 导航到对应页面
    appNavigate(key);
  };

  return {
    userData,
    activeMenu,
    handleLogout,
    handleMenuClick
  };
}