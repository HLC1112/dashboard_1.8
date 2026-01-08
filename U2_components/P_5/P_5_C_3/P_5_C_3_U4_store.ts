/**
 * P_5_C_3 组件与 U4_store 的接口
 */

import { useP5Store } from '../../../U4_stores/S_P5';
import { computed } from 'vue';

/**
 * 获取标签页数据
 */
export const useTabData = () => {
    const store = useP5Store();

    return {
        activeTab: computed(() => store.activeTab),
        tabOptions: computed(() => store.tabOptions),
    };
};

/**
 * 更新激活标签页
 */
export const updateTab = (tab: string) => {
    const store = useP5Store();
    store.updateActiveTab(tab);
};