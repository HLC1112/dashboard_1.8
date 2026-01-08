import { IFunnelItem } from './P_5_C_11_inside_Obj';
import * as echarts from 'echarts';

/**
 * P_5_C_11 工具函数 - 只包含图表渲染逻辑，不包含数据
 */
export function useCardUtils() {

  const titleText = '销售漏斗';

  let chartInstance: echarts.ECharts | null = null;
  const { getOptions } = useFunnelChartOptions();

  /**
   * 初始化图表
   */
  const initChart = (dom: HTMLElement, data: IFunnelItem[]) => {
    if (chartInstance) {
      chartInstance.dispose();
    }

    chartInstance = echarts.init(dom);
    const options = getOptions(data);
    chartInstance.setOption(options);

    // 监听窗口大小变化
    window.addEventListener('resize', handleResize);
  };

  /**
   * 更新图表数据
   */
  const updateChart = (data: IFunnelItem[]) => {
    if (chartInstance) {
      const options = getOptions(data);
      chartInstance.setOption(options);
    }
  };

  /**
   * 处理窗口大小变化
   */
  const handleResize = () => {
    chartInstance?.resize();
  };

  /**
   * 销毁图表
   */
  const disposeChart = () => {
    window.removeEventListener('resize', handleResize);
    chartInstance?.dispose();
    chartInstance = null;
  };

  return {
    titleText,
    initChart,
    updateChart,
    disposeChart
  };

}

/**
 * 漏斗图配置 - 只包含echarts配置逻辑
 */
export function useFunnelChartOptions() {

  const getOptions = (data: IFunnelItem[]) => {

    // 如果没有数据则返回空配置
    const chartData = data && data.length > 0 ? data : [];

    return {
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b} : {c}%'
      },
      legend: {
        data: chartData.map(item => item.name),
        bottom: 0,
        itemWidth: 10,
        itemHeight: 10,
        textStyle: { fontSize: 12 }
      },
      series: [
        {
          name: 'Sales Funnel',
          type: 'funnel',
          left: '10%',
          top: 10,
          bottom: 30,
          width: '80%',
          min: 0,
          max: 100,
          minSize: '0%',
          maxSize: '100%',
          sort: 'descending',
          gap: 2,
          label: {
            show: true,
            position: 'inside',
            formatter: '{c}'
          },
          labelLine: {
            length: 10,
            lineStyle: {
              width: 1,
              type: 'solid'
            }
          },
          itemStyle: {
            borderColor: '#fff',
            borderWidth: 1
          },
          emphasis: {
            label: {
              fontSize: 20
            }
          },
          data: chartData
        }
      ],
      color: ['#5B8FF9', '#5AD8A6', '#5D7092', '#F6BD16', '#E8684A']
    };

  };

  return { getOptions };

}