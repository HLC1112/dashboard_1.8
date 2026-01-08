<template>
  <div :style="componentStyle" class="p-99-c-1-internal-layout">
    
    <div class="header-section">
      <div class="title-row">
        <span class="icon-indicator">◎</span>
        <span class="title-text">{{ props.title }}</span>
      </div>
      <div class="subtitle-text">{{ props.subtitle }}</div>
    </div>

    <div class="toolbar-section">
      <div class="filter-left">
        <select class="select-box"><option>合同金额</option></select>
      </div>

      <div class="actions-right">
        <div class="toggle-group">
          <button :class="{ 'is-active': state.chartType === 'line' }" @click="control.switchChartType('line')">Line</button>
          <button :class="{ 'is-active': state.chartType === 'bar' }" @click="control.switchChartType('bar')">Bar</button>
        </div>
        <button class="btn-settings">⚙ 设置目标</button>
      </div>
    </div>

    <div ref="chartRef" class="echarts-container"></div>
    
  </div>
</template>

<script lang="ts" setup>
import { defineProps, ref } from 'vue';
import { IProps } from './P_99_C_1_inside_Obj';
import { useControl } from './P_99_C_1_control';
import { useComponentStyles } from './P_99_C_1_inside_UI';
import { state } from './P_99_C_1_inside_State';

const props = defineProps<IProps>();
const chartRef = ref<HTMLElement | null>(null);
const control = useControl(props, chartRef);
const { componentStyle } = useComponentStyles(props);
</script>

<style scoped>
.p-99-c-1-internal-layout {
  display: flex; flex-direction: column; padding: 16px; box-sizing: border-box;
  background-color: #fff; border-radius: 8px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}
.header-section { margin-bottom: 12px; }
.title-row { display: flex; align-items: center; font-size: 16px; font-weight: 600; color: #333; }
.icon-indicator { color: #1890ff; margin-right: 8px; }
.subtitle-text { font-size: 12px; color: #999; margin-top: 4px; margin-left: 20px; }
.toolbar-section { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.select-box { padding: 4px 8px; border: 1px solid #d9d9d9; border-radius: 4px; background: #fafafa; font-size: 14px; }
.actions-right { display: flex; gap: 8px; }
.toggle-group { display: flex; border: 1px solid #d9d9d9; border-radius: 4px; overflow: hidden; }
.toggle-group button { border: none; background: #fff; padding: 5px 12px; cursor: pointer; border-right: 1px solid #d9d9d9; transition: all 0.2s; }
.toggle-group button:last-child { border-right: none; }
.toggle-group button.is-active { background: #1890ff; color: #fff; }
.btn-settings { border: 1px solid #d9d9d9; background: #fff; border-radius: 4px; padding: 5px 12px; cursor: pointer; font-size: 13px; }
.echarts-container { flex: 1; min-height: 0; width: 100%; }
</style>