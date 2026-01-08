/**
 * P_5_C_7 组件与 U4_store 的接口
 */

import { useP5Store } from '../../../U4_stores/S_P5';
import { computed } from 'vue';

/**
 * 获取简报卡片数据
 */
export const useBriefingData = () => {
    const store = useP5Store();

    return {
        briefingList: computed(() => store.briefingList),
    };
};

/**
 * 获取加载状态
 */
export const useLoadingState = () => {
    const store = useP5Store();

    return {
        loadingState: computed(() => store.loadingState),
    };
};

/**
 * 设置加载状态
 */
export const setLoading = (key: string, value: boolean) => {
    const store = useP5Store();
    store.setLoading(key as any, value);
};