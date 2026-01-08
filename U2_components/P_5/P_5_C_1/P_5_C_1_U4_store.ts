/**
 * P_5_C_1 组件与 U4_store 的接口
 * 提供 store 访问和操作方法
 */

import { useP5Store } from '../../../U4_stores/S_P5';
import { computed } from 'vue';
import type { UserInfoDTO } from '../../../U13_DTO/P_5/P_5_C_1_DTO';

/**
 * 获取用户数据
 */
export const useUserData = () => {
    const store = useP5Store();

    return {
        userData: computed(() => store.userData),
        activeMenu: computed(() => store.activeMenu),
    };
};

/**
 * 更新用户数据
 */
export const updateUserData = (data: Partial<UserInfoDTO>) => {
    const store = useP5Store();
    store.updateUserData(data);
};

/**
 * 更新激活菜单
 */
export const updateActiveMenu = (menuId: string) => {
    const store = useP5Store();
    store.updateActiveMenu(menuId);
};