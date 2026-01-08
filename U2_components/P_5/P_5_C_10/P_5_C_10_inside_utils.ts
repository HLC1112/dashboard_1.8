import { IChartData } from './P_5_C_10_inside_Obj';
import * as echarts from 'echarts';

export function useChartUtils() {

  const getOption = (data?: IChartData) => {
    // 默认数据兜底
    const xAxisData = data?.xAxis || [];
    const datasets = data?.datasets || [];

    // 定义颜色常量：目标(橙色), 实际(蓝色)
    const colorTarget = '#FAAD14'; 
    const colorActual = '#1890FF'; 

    return {
      // 全局颜色序列
      color: [colorTarget, colorActual],

      // 提示框配置
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderColor: '#E9E9E9',
        borderWidth: 1,
        padding: [10, 16],
        textStyle: {
          color: '#666',
          fontSize: 12
        },
        extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.15); border-radius: 4px;',
        // 自定义 Tooltip 格式
        formatter: function (params: any) {
            let html = `<div style="margin-bottom: 4px; font-weight: 500; color: #333;">${params[0].name}</div>`;
            params.forEach((item: any) => {
                const dot = `<span style="display:inline-block;margin-right:8px;border-radius:50%;width:8px;height:8px;background-color:${item.color};"></span>`;
                html += `<div style="display: flex; justify-content: space-between; align-items: center; min-width: 120px; margin-top: 4px;">
                            <span style="color: #666;">${dot}${item.seriesName}</span>
                            <span style="font-weight: 600; color: #333; margin-left: 12px;">${item.value}</span>
                         </div>`;
            });
            return html;
        }
      },

      // 图例配置 (底部显隐按钮)
      legend: {
        bottom: 0,
        icon: 'circle',
        itemWidth: 8,
        itemHeight: 8,
        itemGap: 24,
        textStyle: {
            color: '#666',
            fontSize: 12
        },
        // 对应 series.name
        data: ['合同目标', '实际完成']
      },

      // 网格布局，预留底部 Legend 空间
      grid: {
        left: '20px',
        right: '20px',
        bottom: '40px', 
        top: '10%',
        containLabel: true
      },

      // X 轴
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: xAxisData,
        axisLine: {
          lineStyle: { color: '#F0F0F0' }
        },
        axisLabel: {
          color: '#999',
          margin: 12
        },
        axisTick: { show: false }
      },

      // Y 轴
      yAxis: {
        type: 'value',
        splitLine: {
          lineStyle: {
            color: '#F5F5F5',
            type: 'dashed'
          }
        },
        axisLabel: { color: '#999' }
      },

      // 数据序列
      series: [
        // 1. 合同目标 (橙色线)
        {
          name: '合同目标',
          type: 'line',
          smooth: true,
          showSymbol: true,
          symbol: 'circle',
          symbolSize: 6,
          itemStyle: {
            color: colorTarget,
            borderWidth: 2,
            borderColor: '#FFF'
          },
          lineStyle: {
            width: 2,
            color: colorTarget
          },
          // 从数据集中查找 '合同目标'
          data: datasets.find(d => d.name === '合同目标')?.data || []
        },
        // 2. 实际完成 (蓝色线 + 渐变填充)
        {
          name: '实际完成',
          type: 'line',
          smooth: true,
          showSymbol: true,
          symbol: 'circle',
          symbolSize: 6,
          itemStyle: {
             color: colorActual,
             borderWidth: 2,
             borderColor: '#FFF'
          },
          lineStyle: {
            width: 3,
            color: colorActual
          },
          // 区域渐变
          areaStyle: {
            opacity: 0.8,
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(24, 144, 255, 0.2)' },
              { offset: 1, color: 'rgba(24, 144, 255, 0)' }
            ])
          },
          // 从数据集中查找 '实际完成'
          data: datasets.find(d => d.name === '实际完成')?.data || []
        }
      ]
    };
  };

  return {
    getOption,
  };
}