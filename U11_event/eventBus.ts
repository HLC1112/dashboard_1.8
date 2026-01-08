import mitt, { Emitter } from 'mitt';

/**
 * 事件常量定义
 * 使用常量避免硬编码字符串，提高代码可维护性
 */
export const EVENTS = {
    // P_5 页面相关事件
    P5_USER_LOGOUT: 'p5:user:logout',
    P5_TAB_CHANGE: 'p5:tab:change',
    P5_GLOBAL_SEARCH: 'p5:global:search',
    P5_SUMMARY_CLICK: 'p5:summary:click',
    P5_USER_CLICK: 'p5:user:click',
    P5_FOLLOW_ACTION: 'p5:follow:action',
    P5_DATA_REFRESH: 'p5:data:refresh',

    // P_0 页面相关事件
    P0_USER_LOGIN: 'p0:user:login',
    P0_USER_LOGOUT: 'p0:user:logout',
    P0_NAVIGATION: 'p0:navigation',

    // 全局事件
    GLOBAL_ERROR: 'global:error',
    GLOBAL_SUCCESS: 'global:success',
    GLOBAL_LOADING: 'global:loading',
    GLOBAL_NOTIFICATION: 'global:notification',
} as const;

/**
 * 事件类型定义
 */
export type EventType = {
    // P_5 事件类型
    [EVENTS.P5_USER_LOGOUT]: void;
    [EVENTS.P5_TAB_CHANGE]: { tab: string };
    [EVENTS.P5_GLOBAL_SEARCH]: { scope: string; dateRange: string[] };
    [EVENTS.P5_SUMMARY_CLICK]: { id: string; category: string };
    [EVENTS.P5_USER_CLICK]: { userId: string; name: string };
    [EVENTS.P5_FOLLOW_ACTION]: { customerId: string };
    [EVENTS.P5_DATA_REFRESH]: void;

    // P_0 事件类型
    [EVENTS.P0_USER_LOGIN]: { username: string };
    [EVENTS.P0_USER_LOGOUT]: void;
    [EVENTS.P0_NAVIGATION]: { path: string };

    // 全局事件类型
    [EVENTS.GLOBAL_ERROR]: { message: string; code?: string };
    [EVENTS.GLOBAL_SUCCESS]: { message: string };
    [EVENTS.GLOBAL_LOADING]: { loading: boolean };
    [EVENTS.GLOBAL_NOTIFICATION]: { type: 'info' | 'success' | 'warning' | 'error'; message: string };
};

/**
 * 事件总线实例
 * 使用 mitt 库实现轻量级事件总线
 */
export const eventBus: Emitter<EventType> = mitt<EventType>();

/**
 * 事件总线辅助函数
 */
export const EventBusHelper = {
    /**
     * 发送事件
     */
    emit<K extends keyof EventType>(event: K, data: EventType[K]) {
        eventBus.emit(event, data);
    },

    /**
     * 监听事件
     */
    on<K extends keyof EventType>(event: K, handler: (data: EventType[K]) => void) {
        eventBus.on(event, handler);
    },

    /**
     * 取消监听
     */
    off<K extends keyof EventType>(event: K, handler: (data: EventType[K]) => void) {
        eventBus.off(event, handler);
    },

    /**
     * 清空所有监听器
     */
    clear() {
        eventBus.all.clear();
    }
};
