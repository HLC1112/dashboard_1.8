/**
 * P_5_C_2 组件与 U4_store 的接口
 */

import { useP5Store } from '../../../U4_stores/S_P5';
import { computed } from 'vue';

/**
 * 获取页面头部数据
 */
export const useHeaderData = () => {
    const store = useP5Store();

    return {
        headerData: computed(() => store.headerData),
    };
};

/**
 * 更新头部数据
 */
export const updateHeaderData = (data: { title?: string; updateTime?: string }) => {
    const store = useP5Store();
    store.updateHeaderData(data);
};