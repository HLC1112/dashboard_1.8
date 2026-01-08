/**
 * P_5_C_11 组件与 U4_store 的接口
 */

import { useP5Store } from '../../../U4_stores/S_P5';
import { computed } from 'vue';

/**
 * 获取漏斗图数据
 */
export const useFunnelData = () => {
    const store = useP5Store();

    return {
        funnelData: computed(() => store.funnelData),
    };
};

/**
 * 更新漏斗图数据
 */
export const updateFunnelData = (data: any[]) => {
    const store = useP5Store();
    store.updateFunnelData(data);
};