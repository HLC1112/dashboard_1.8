/**
 * P_5_C_12 组件与 U4_store 的接口
 */

import { useP5Store } from '../../../U4_stores/S_P5';
import { computed } from 'vue';

/**
 * 获取进度数据
 */
export const useProgressData = () => {
    const store = useP5Store();

    return {
        progressData: computed(() => store.progressData),
    };
};

/**
 * 更新进度数据
 */
export const updateProgressData = (data: { target?: number; completed?: number }) => {
    const store = useP5Store();
    store.updateProgressData(data);
};