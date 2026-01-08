<template>
  <div :style="componentStyle">
    <div :style="headerStyle">
      <span :style="titleStyle">{{ titleText }}</span>
    </div>

    <div :style="contentStyle">
      <div :style="chartContainerStyle">
        <svg :width="circleSize" :height="circleSize" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            :stroke="trackColor"
            :stroke-width="strokeWidth"
          />
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            :stroke="progressColor"
            :stroke-width="strokeWidth"
            stroke-linecap="round"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="strokeDashoffset"
            transform="rotate(-90 100 100)"
            style="transition: stroke-dashoffset 0.6s ease 0s;"
          />
        </svg>
        
        <div :style="centerTextStyle">
          <div :style="percentageStyle">{{ percentageText }}</div>
          <div :style="labelStyle">完成率</div>
        </div>
      </div>

      <div :style="infoContainerStyle">
        <div :style="infoItemStyle">
          <span :style="labelStyle">目标金额</span>
          <span :style="amountStyle">¥ {{ formatMoney(progressData.target) }}</span>
        </div>
        <div :style="infoItemStyle">
          <span :style="labelStyle">已完成</span>
          <span :style="completedAmountStyle">¥ {{ formatMoney(progressData.completed) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useControl } from './P_5_C_12_control';
import { useComponentStyles } from './P_5_C_12_inside_UI';
import { useProgressUtils } from './P_5_C_12_inside_utils';

// 从 store 获取数据
const { progressData } = useControl();

// 使用样式
const {
  componentStyle,
  headerStyle,
  titleStyle,
  contentStyle,
  chartContainerStyle,
  centerTextStyle,
  percentageStyle,
  labelStyle,
  infoContainerStyle,
  infoItemStyle,
  amountStyle,
  completedAmountStyle
} = useComponentStyles({ 
  targetAmount: progressData.value.target,
  completedAmount: progressData.value.completed
});

// 使用工具函数（传入响应式数据）
const {
  titleText,
  circleSize,
  trackColor,
  progressColor,
  strokeWidth,
  circumference,
  strokeDashoffset,
  percentageText,
  formatMoney
} = useProgressUtils({ 
  targetAmount: progressData.value.target,
  completedAmount: progressData.value.completed
});
</script>