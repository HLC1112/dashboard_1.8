<template>
  <div :style="componentStyle">
    <div :style="cardHeaderStyle">
      <span :style="titleStyle">{{ titleText }}</span>
    </div>

    <div :style="contentContainerStyle">
      <div 
        v-for="(item, index) in rankingList" 
        :key="item.userId || index" 
        :style="rowStyle"
        @click="handleUserClick(item)"
      >
        <div :style="getRankStyle(index)">{{ index + 1 }}</div>
        
        <img 
          :src="item.avatar || defaultAvatar" 
          :style="avatarStyle" 
          alt="user"
        />

        <div :style="infoContainerStyle">
          <div :style="nameStyle">{{ item.name }}</div>
          <div :style="amountStyle">¥ {{ item.amount }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useControl } from './P_5_C_14_control';
import { useComponentStyles } from './P_5_C_14_inside_UI';
import { useListUtils } from './P_5_C_14_inside_utils';
import { P_5_C_14_U6_assets } from './P_5_C_14_U6_assets';

// 从 store 获取数据和方法
const { rankingList, handleUserClick } = useControl();

// 使用样式
const { 
  componentStyle, 
  cardHeaderStyle, 
  titleStyle, 
  contentContainerStyle, 
  rowStyle, 
  avatarStyle, 
  infoContainerStyle, 
  nameStyle, 
  amountStyle 
} = useComponentStyles({ rankingList });

// 使用工具函数
const { titleText, getRankStyle } = useListUtils();

// 默认头像
const defaultAvatar = P_5_C_14_U6_assets.defaultAvatar;
</script>