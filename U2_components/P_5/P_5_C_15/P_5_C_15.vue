<template>
  <div :style="componentStyle">
    <div :style="headerStyle">
      <span :style="titleStyle">{{ titleText }}</span>
    </div>

    <div :style="listContainerStyle">
      <div 
        v-for="(item, index) in alertList" 
        :key="item.customerId || index" 
        :style="itemStyle"
      >
        <div :style="itemInfoStyle">
          <div :style="customerNameStyle">{{ item.customerName }}</div>
          <P_5_C_16 :days="item.daysUncontacted" />
        </div>
        
        <button 
          :style="buttonStyle" 
          @click="handleFollowClick(item)"
        >
          去跟进
        </button>
      </div>
      
      <div v-if="!alertList || alertList.length === 0" :style="emptyStyle">
        暂无预警
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useControl } from './P_5_C_15_control';
import { useComponentStyles } from './P_5_C_15_inside_UI';
import { useCardUtils } from './P_5_C_15_inside_utils';
import P_5_C_16 from '../P_5_C_16/P_5_C_16.vue';

// 从 store 获取数据和方法
const { alertList, handleFollow } = useControl();

// 处理跟进点击
const handleFollowClick = (item: any) => {
  handleFollow(item.customerId);
};

// 使用样式
const { 
  componentStyle, 
  headerStyle, 
  titleStyle, 
  listContainerStyle, 
  itemStyle, 
  itemInfoStyle, 
  customerNameStyle, 
  buttonStyle,
  emptyStyle
} = useComponentStyles({ alertList });

// 使用工具函数
const { titleText } = useCardUtils();
</script>