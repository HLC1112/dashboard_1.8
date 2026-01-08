/**
 * P_5_C_9 组件与 U4_store 的接口
 */

import { useP5Store } from '../../../U4_stores/S_P5';
import { computed } from 'vue';

/**
 * 获取合同趋势数据
 */
export const useChartData = () => {
    const store = useP5Store();
    return {
        chartData: computed(() => store.contractTrendData),
    };
};

/**
 * 更新合同趋势数据 (如需)
 */
export const updateChartData = (data: any) => {
    const store = useP5Store();
    store.updateContractTrendData(data);
};