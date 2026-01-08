/**
 * P_5_C_13 组件与 U4_store 的接口
 */

import { useP5Store } from '../../../U4_stores/S_P5';
import { computed } from 'vue';

/**
 * 获取汇总列表数据
 */
export const useSummaryData = () => {
    const store = useP5Store();

    return {
        summaryList: computed(() => store.summaryList),
    };
};

/**
 * 更新汇总列表
 */
export const updateSummaryList = (data: any[]) => {
    const store = useP5Store();
    store.updateSummaryList(data);
};