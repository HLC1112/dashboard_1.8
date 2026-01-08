<template>
  <div :style="componentStyle">
    <div :style="cardHeaderStyle">
      <div :style="headerIconStyle" v-if="headerIcon">
        <img :src="headerIcon" style="width: 100%; height: 100%; object-fit: contain;" />
      </div>
      <span :style="titleStyle">{{ titleText }}</span>
      <div :style="extraStyle">
        <slot name="extra"></slot>
      </div>
    </div>

    <div :style="cardBodyStyle">
      <div :style="tableHeaderStyle">
        <div :style="[cellStyle, headerCellStyle, { flex: 2 }]">类型</div>
        <div :style="[cellStyle, headerCellStyle, { flex: 1 }]">数量</div>
        <div :style="[cellStyle, headerCellStyle, { flex: 1 }]">金额</div>
      </div>
      
      <div 
        v-for="(row, index) in summaryList" 
        :key="row.id || index" 
        :style="rowStyle"
        @click="handleRowClick(row)"
      >
        <div :style="[cellStyle, { flex: 2, color: '#333' }]">{{ row.category }}</div>
        <div :style="[cellStyle, { flex: 1 }]">{{ row.count }}</div>
        <div :style="[cellStyle, { flex: 1 }]">{{ row.amount }}</div>
      </div>
      
      <div v-if="!summaryList || summaryList.length === 0" :style="emptyStyle">
        暂无数据
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useControl } from './P_5_C_13_control';
import { useComponentStyles } from './P_5_C_13_inside_UI';
import { useCardUtils } from './P_5_C_13_inside_utils';
import { P_5_C_13_U6_assets } from './P_5_C_13_U6_assets';

// 从 store 获取数据和方法
const { summaryList, handleRowClick } = useControl();

// 使用样式
const { 
  componentStyle, 
  cardHeaderStyle, 
  titleStyle, 
  extraStyle,
  headerIconStyle,
  cardBodyStyle,
  tableHeaderStyle,
  rowStyle,
  cellStyle,
  headerCellStyle,
  emptyStyle
} = useComponentStyles({ tableData: summaryList });

// 使用工具函数
const { titleText } = useCardUtils();
const headerIcon = P_5_C_13_U6_assets.headerIcon;
</script>