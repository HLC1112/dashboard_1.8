/**
 * P_5_C_14 组件 DTO 定义
 * 排名列表数据传输对象
 */

/**
 * 排名用户 DTO
 */
export interface RankingUserDTO {
    userId: string;
    name: string;
    amount: string;
    avatar?: string;
    rank?: number;
    trend?: 'up' | 'down' | 'same';
}

/**
 * 排名列表 DTO
 */
export interface RankingListDTO {
    users: RankingUserDTO[];
    period?: string;
}
