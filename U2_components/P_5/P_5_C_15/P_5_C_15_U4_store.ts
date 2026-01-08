/**
 * P_5_C_15 组件与 U4_store 的接口
 */

import { useP5Store } from '../../../U4_stores/S_P5';
import { computed } from 'vue';

/**
 * 获取提醒列表数据
 */
export const useAlertData = () => {
    const store = useP5Store();

    return {
        alertList: computed(() => store.alertList),
    };
};

/**
 * 更新提醒列表
 */
export const updateAlertList = (data: any[]) => {
    const store = useP5Store();
    store.updateAlertList(data);
};