<template>
  <div :style="componentStyle">
    <div :style="tabsContainerStyle">
      <div 
        v-for="option in tabOptions" 
        :key="option.value"
        :style="[tabItemStyle, activeTab === option.value ? activeTabStyle : {}]"
        @click="handleTabChange(option.value)"
      >
        {{ option.label }}
        <div v-if="activeTab === option.value" :style="activeLineStyle"></div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useControl } from './P_5_C_3_control';
import { useComponentStyles } from './P_5_C_3_inside_UI';

// 从 store 获取数据和方法
const { activeTab, tabOptions, handleTabChange } = useControl();

// 使用样式
const { 
  componentStyle, 
  tabsContainerStyle, 
  tabItemStyle, 
  activeTabStyle,
  activeLineStyle 
} = useComponentStyles({ 
  modelValue: activeTab, 
  options: tabOptions 
});
</script>