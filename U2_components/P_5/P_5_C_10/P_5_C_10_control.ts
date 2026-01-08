import * as echarts from 'echarts';

import { IProps } from './P_5_C_10_inside_Obj';

import { useChartUtils } from './P_5_C_10_inside_utils';



export function useControl(props: IProps) {

  let chartInstance: echarts.ECharts | null = null;

  const { getOption } = useChartUtils();



  const initChart = (dom: HTMLElement) => {

    if (chartInstance) {

      chartInstance.dispose();

    }

    chartInstance = echarts.init(dom);

    const option = getOption(props.chartData);

    chartInstance.setOption(option);



    window.addEventListener('resize', handleResize);

  };



  const updateChart = (data: any) => {

    if (chartInstance) {

      const option = getOption(data);

      chartInstance.setOption(option);

    }

  };



  const handleResize = () => {

    chartInstance?.resize();

  };



  const disposeChart = () => {

    window.removeEventListener('resize', handleResize);

    chartInstance?.dispose();

    chartInstance = null;

  };



  return {

    initChart,

    updateChart,

    disposeChart,

  };

}