<template>
  <div :style="componentStyle">
    <div :style="headerContainerStyle">
      <div :style="titleStyle">{{ headerData.title }}</div>
      <div v-if="headerData.updateTime" :style="subTitleStyle">
        更新时间：{{ headerData.updateTime }}
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useControl } from './P_5_C_2_control';
import { useComponentStyles } from './P_5_C_2_inside_UI';

// 从 store 获取数据
const { headerData } = useControl();

// 使用样式
const { componentStyle, headerContainerStyle, titleStyle, subTitleStyle } = useComponentStyles({ 
  title: headerData.value.title,
  updateTime: headerData.value.updateTime 
});
</script>