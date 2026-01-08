/**
 * P_5_C_1 组件 DTO 定义
 * 用户信息和菜单相关数据传输对象
 */

/**
 * 用户信息 DTO
 */
export interface UserInfoDTO {
    name: string;
    avatar: string;
    role?: string;
    email?: string;
    department?: string;
}

/**
 * 菜单项 DTO
 */
export interface MenuItemDTO {
    id: string;
    label: string;
    icon?: string;
    path?: string;
    children?: MenuItemDTO[];
}

/**
 * 激活菜单状态 DTO
 */
export interface ActiveMenuDTO {
    menuId: string;
}
