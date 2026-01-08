<template>
  <div :style="componentStyle">
    <div :style="gridStyle">
      <P_5_C_8
        v-for="(item, index) in briefingList"
        :key="index"
        :label="item.label"
        :value="item.value"
        :trend="item.trend"
        @click="handleCardClick(item)"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useControl } from './P_5_C_7_control';
import { useComponentStyles } from './P_5_C_7_inside_UI';
import P_5_C_8 from '../P_5_C_8/P_5_C_8.vue';

// 从 store 获取数据
const { briefingList, loadingState, handleCardClick } = useControl();

// 使用样式
const { componentStyle, gridStyle } = useComponentStyles({ 
  loading: loadingState.value.briefing 
});
</script>