<template>
  <div :style="componentStyle">
    <div :style="cardHeaderStyle">
      <span :style="titleStyle">{{ titleText }}</span>
    </div>

    <div :style="cardBodyStyle">
      <div ref="chartRef" :style="chartContainerStyle"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue';
import { useControl } from './P_5_C_11_control';
import { useComponentStyles } from './P_5_C_11_inside_UI';
import { useCardUtils } from './P_5_C_11_inside_utils';

const chartRef = ref<HTMLElement | null>(null);

// 从 store 获取数据
const { funnelData } = useControl();

// 使用样式
const { 
  componentStyle, 
  cardHeaderStyle, 
  titleStyle, 
  cardBodyStyle,
  chartContainerStyle 
} = useComponentStyles({ funnelData });

// 使用工具函数
const { titleText, initChart, updateChart } = useCardUtils();

// 生命周期
onMounted(() => {
  if (chartRef.value && initChart) {
    initChart(chartRef.value, funnelData.value);
  }
});

// 监听数据变化
watch(funnelData, (newVal) => {
  if (updateChart) {
    updateChart(newVal);
  }
}, { deep: true });
</script>