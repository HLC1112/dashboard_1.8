import { onMounted, onUnmounted, nextTick, watch, Ref } from 'vue';
import * as echarts from 'echarts';
import { IProps } from './P_99_C_1_inside_Obj';
import { state } from './P_99_C_1_inside_State';
import { getChartOption } from './P_99_C_1_inside_utils';
import { P_99_C_1_U3_api } from './P_99_C_1_U3_api'; 

export function useControl(props: IProps, chartRef: Ref<HTMLElement | null>) {
  let myChart: echarts.ECharts | null = null;
     // 1. 初始化图表
  const initChart = () => {
    if (!chartRef.value) return;
    myChart = echarts.init(chartRef.value);
	// 初始渲染时数据为空，utils 会自动补0渲染
    updateChart(); 
  };
// 2. 更新图表视图
  const updateChart = () => {
    if (!myChart) return;
    const option = getChartOption(state.seriesData, state.xAxisData, state.chartType);
    myChart.setOption(option);
  };
// 3. 业务逻辑：通过 Bridge 获取数据
  const loadData = async () => {
    try {
      console.log('P_99_C_1: 开始请求数据...');
	  // 调用接口层方法
      const res = await P_99_C_1_U3_api.fetchData(); 
	  // 更新 State
      state.xAxisData = res.dates;
      state.seriesData = res.values;
      console.log('P_99_C_1: 数据更新成功');
    } catch (e) {
      console.error('P_99_C_1: 数据获取失败', e);
    }
  };
// 4. 交互逻辑
  const switchChartType = (type: 'line' | 'bar') => {
    state.chartType = type;
    if (myChart) {
      myChart.setOption({ series: [{ type: type }] });
    }
  };

  const handleResize = () => myChart?.resize();
// 监听 State 变化
  watch(() => [state.seriesData, state.xAxisData], () => {
    updateChart();
  }, { deep: true });

  onMounted(() => {
    nextTick(() => {
      initChart();
      loadData();// 挂载即请求
      window.addEventListener('resize', handleResize);
    });
  });

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
    myChart?.dispose();
  });

  return { switchChartType };
}