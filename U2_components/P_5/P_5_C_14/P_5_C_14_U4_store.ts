/**
 * P_5_C_14 组件与 U4_store 的接口
 */

import { useP5Store } from '../../../U4_stores/S_P5';
import { computed } from 'vue';

/**
 * 获取排名列表数据
 */
export const useRankingData = () => {
    const store = useP5Store();

    return {
        rankingList: computed(() => store.rankingList),
    };
};

/**
 * 更新排名列表
 */
export const updateRankingList = (data: any[]) => {
    const store = useP5Store();
    store.updateRankingList(data);
};