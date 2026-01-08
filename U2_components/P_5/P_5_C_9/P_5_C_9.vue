<template>
  <div :style="componentStyle">
    <div :style="cardHeaderStyle">
      <span :style="titleStyle">{{ titleText }}</span>
    </div>

    <div :style="cardBodyStyle">
      <P_5_C_10 :chartData="chartData" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useControl } from './P_5_C_9_control';
import { useComponentStyles } from './P_5_C_9_inside_UI';
import { useCardUtils } from './P_5_C_9_inside_utils';
import P_5_C_10 from '../P_5_C_10/P_5_C_10.vue';

// 从控制逻辑获取数据
const { chartData } = useControl();

// 使用样式
const { 
  componentStyle, 
  cardHeaderStyle, 
  titleStyle, 
  cardBodyStyle 
} = useComponentStyles({});

// 使用工具函数
const { titleText } = useCardUtils();
</script>