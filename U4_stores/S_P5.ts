import { defineStore } from 'pinia';
import { ref, reactive } from 'vue';
import type { UserInfoDTO } from '../U13_DTO/P_5/P_5_C_1_DTO';
import type { HeaderInfoDTO } from '../U13_DTO/P_5/P_5_C_2_DTO';
import type { TabOptionDTO } from '../U13_DTO/P_5/P_5_C_3_DTO';
import type { ContractTrendDataDTO } from '../U13_DTO/P_5/P_5_C_9_DTO';
import type { FunnelDataItemDTO } from '../U13_DTO/P_5/P_5_C_11_DTO';
import type { ProgressDataDTO } from '../U13_DTO/P_5/P_5_C_12_DTO';
import type { SummaryListItemDTO } from '../U13_DTO/P_5/P_5_C_13_DTO';
import type { RankingUserDTO } from '../U13_DTO/P_5/P_5_C_14_DTO';
import type { AlertItemDTO } from '../U13_DTO/P_5/P_5_C_15_DTO';

/**
 * P_5 页面共享状态 Store
 * 管理仪表盘页面的所有共享数据
 */
export const useP5Store = defineStore('p5', () => {
    // ===================================
    // 1. C1: 用户数据
    // ===================================
    const userData = reactive<UserInfoDTO>({
        name: 'Admin',
        avatar: '/static/images/P_5/P_5_E_16.png'
    });

    const activeMenu = ref<string>('dashboard');

    // ===================================
    // 2. C2: 头部数据
    // ===================================
    const headerData = reactive<HeaderInfoDTO>({
        title: '仪表盘',
        updateTime: '2025-12-30 12:00:00'
    });

    // ===================================
    // 3. C3: 标签页数据
    // ===================================
    const activeTab = ref<string>('personal');

    const tabOptions = ref<TabOptionDTO[]>([
        { label: '仪表盘', value: 'personal' },
        { label: '员工客户分析', value: 'analysis' },
        { label: '业绩报表', value: 'report' }
    ]);

    // ===================================
    // 4. C7: 简报卡片数据
    // ===================================
    const briefingList = ref([
        { label: '新增客户', value: 128, trend: 15 },
        { label: '新增联系人', value: 345, trend: 8 },
        { label: '新增商机', value: 56, trend: -5 },
        { label: '新增合同', value: 23, trend: 12 },
        { label: '回款金额', value: '1.2M', trend: 20 },
        { label: '跟进记录', value: 890, trend: 5 },
        { label: '待办任务', value: 12, trend: 0 },
        { label: '新增拜访', value: 67, trend: 10 },
    ]);

    // ===================================
    // 5. 加载状态
    // ===================================
    const loadingState = reactive({
        briefing: false,
        funnel: false,
        progress: false,
        summary: false,
        ranking: false,
        alert: false
    });
	
	// ===================================
	    // 10. C9: 合同趋势数据
	    // ===================================
	    const contractTrendData = reactive<ContractTrendDataDTO>({
	        xAxis: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
	        datasets: [
	            {
	                name: '合同目标',
	                data: [120, 130, 100, 120, 90, 230, 210, 200, 180, 250, 260, 280]
	            },
	            {
	                name: '实际完成',
	                data: [220, 180, 190, 210, 290, 330, 310, 320, 300, 340, 360, 380]
	            }
	        ]
	    });

    // ===================================
    // 5. C11: 漏斗数据
    // ===================================
    const funnelData = ref<FunnelDataItemDTO[]>([
        { name: '线索', value: 100 },
        { name: '初访', value: 80 },
        { name: '意向', value: 60 },
        { name: '报价', value: 40 },
        { name: '合同', value: 20 }
    ]);

    // ===================================
    // 6. C12: 进度数据
    // ===================================
    const progressData = reactive<ProgressDataDTO>({
        target: 5000000,
        completed: 3250000
    });

    // ===================================
    // 7. C13: 汇总列表
    // ===================================
    const summaryList = ref<SummaryListItemDTO[]>([
        { id: '1', category: '新增客户', count: 128, amount: '---' },
        { id: '2', category: '新增商机', count: 45, amount: '¥ 120,000' },
        { id: '3', category: '合同签订', count: 12, amount: '¥ 980,000' },
        { id: '4', category: '回款记录', count: 28, amount: '¥ 450,000' },
        { id: '5', category: '跟进记录', count: 345, amount: '---' },
    ]);

    // ===================================
    // 8. C14: 排名列表
    // ===================================
    const rankingList = ref<RankingUserDTO[]>([
        { userId: 'u1', name: '张三', amount: '2,450,000', avatar: '' },
        { userId: 'u2', name: '李四', amount: '1,880,000', avatar: '' },
        { userId: 'u3', name: '王五', amount: '1,200,000', avatar: '' },
        { userId: 'u4', name: '赵六', amount: '980,000', avatar: '' },
        { userId: 'u5', name: '钱七', amount: '650,000', avatar: '' },
    ]);

    // ===================================
    // 9. C15: 提醒列表
    // ===================================
    const alertList = ref<AlertItemDTO[]>([
        { customerId: 'c1', customerName: '上海科技无限公司', daysUncontacted: 8 },
        { customerId: 'c2', customerName: '北京创新贸易部', daysUncontacted: 15 },
        { customerId: 'c3', customerName: '广州未来制造厂', daysUncontacted: 35 },
        { customerId: 'c4', customerName: '深圳电子集团', daysUncontacted: 42 },
    ]);

    // ===================================
    // Actions
    // ===================================

    /**
     * 更新用户信息
     */
    const updateUserData = (data: Partial<UserInfoDTO>) => {
        Object.assign(userData, data);
    };

    /**
     * 更新激活菜单
     */
    const updateActiveMenu = (menuId: string) => {
        activeMenu.value = menuId;
    };

    /**
     * 更新激活标签页
     */
    const updateActiveTab = (tabValue: string) => {
        activeTab.value = tabValue;
    };

    /**
     * 更新头部信息
     */
    const updateHeaderData = (data: Partial<HeaderInfoDTO>) => {
        Object.assign(headerData, data);
    };

    /**
     * 设置加载状态
     */
    const setLoading = (key: keyof typeof loadingState, value: boolean) => {
        loadingState[key] = value;
    };
	
	// ===================================
	    // Actions
	    // ===================================
	    
	    /**
	     * 更新合同趋势数据
	     */
	    const updateContractTrendData = (data: Partial<ContractTrendDataDTO>) => {
	        if (data.xAxis) contractTrendData.xAxis = data.xAxis;
	        if (data.datasets) contractTrendData.datasets = data.datasets;
	    };

    /**
     * 更新漏斗数据
     */
    const updateFunnelData = (data: FunnelDataItemDTO[]) => {
        funnelData.value = data;
    };

    /**
     * 更新进度数据
     */
    const updateProgressData = (data: Partial<ProgressDataDTO>) => {
        Object.assign(progressData, data);
    };

    /**
     * 更新汇总列表
     */
    const updateSummaryList = (data: SummaryListItemDTO[]) => {
        summaryList.value = data;
    };

    /**
     * 更新排名列表
     */
    const updateRankingList = (data: RankingUserDTO[]) => {
        rankingList.value = data;
    };

    /**
     * 更新提醒列表
     */
    const updateAlertList = (data: AlertItemDTO[]) => {
        alertList.value = data;
    };

    /**
     * 刷新所有数据
     */
    const refreshAllData = async () => {
        // 这里应该调用 API 获取最新数据
        console.log('Refreshing all dashboard data...');
        // TODO: 实现数据刷新逻辑
    };

    return {
        // State
        userData,
        activeMenu,
        headerData,
        activeTab,
        tabOptions,
        briefingList,
        loadingState,
        funnelData,
        progressData,
        summaryList,
        rankingList,
        alertList,
contractTrendData,        // 新增导出
        updateContractTrendData,  // 新增导出
        // Actions
        updateUserData,
        updateActiveMenu,
        updateActiveTab,
        updateHeaderData,
        setLoading,
        updateFunnelData,
        updateProgressData,
        updateSummaryList,
        updateRankingList,
        updateAlertList,
        refreshAllData,
    };
});
