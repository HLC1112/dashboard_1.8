/**
 * P_5_C_4 组件与 U4_store 的接口
 */

import { useP5Store } from '../../../U4_stores/S_P5';

/**
 * 设置加载状态
 */
export const setLoading = (key: string, value: boolean) => {
    const store = useP5Store();
    store.setLoading(key as any, value);
};