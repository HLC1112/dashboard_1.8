import { EChartsOption } from 'echarts';

export function getChartOption(
  data: number[] | undefined, 
  xAxisData: string[] | undefined, 
  type: 'line' | 'bar'
): EChartsOption {
  const defaultXAxis = ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'];
  const finalXAxisData = (xAxisData && xAxisData.length > 0) ? xAxisData : defaultXAxis;
  
  let finalSeriesData: number[] = [];
  if (data && data.length > 0) {
    finalSeriesData = data;
  } else {
    finalSeriesData = new Array(finalXAxisData.length).fill(0);
  }

  return {
    grid: { top: '15%', left: '2%', right: '4%', bottom: '15%', containLabel: true },
    tooltip: { trigger: 'axis' },
    legend: { data: ['实际完成金额'], bottom: '0%', icon: 'circle' },
    xAxis: { type: 'category', data: finalXAxisData, axisLine: { lineStyle: { color: '#e0e0e0' } }, axisLabel: { color: '#666' } },
    yAxis: { type: 'value', name: '元', splitLine: { lineStyle: { type: 'dashed', color: '#eee' } } },
    series: [{ name: '实际完成金额', type: type, data: finalSeriesData, itemStyle: { color: '#1890ff' }, symbol: 'circle', symbolSize: 8, smooth: false }]
  };
}
export const P_99_C_1_inside_utils = { getChartOption };