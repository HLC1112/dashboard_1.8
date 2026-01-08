<template>

  <div :style="componentStyle">

    <div ref="chartRef" :style="chartStyle"></div>

  </div>

</template>



<script lang="ts" setup>

import { defineProps, onMounted, ref, watch, onUnmounted } from 'vue';

import { IProps } from './P_5_C_10_inside_Obj';

import { useControl } from './P_5_C_10_control';

import { useComponentStyles } from './P_5_C_10_inside_UI';



const props = defineProps<IProps>();

const chartRef = ref<HTMLElement | null>(null);



const { initChart, updateChart, disposeChart } = useControl(props);

const { componentStyle, chartStyle } = useComponentStyles(props);



onMounted(() => {

  if (chartRef.value) {

    initChart(chartRef.value);

  }

});



onUnmounted(() => {

  disposeChart();

});



watch(() => props.chartData, (newVal) => {

  updateChart(newVal);

}, { deep: true });

</script>