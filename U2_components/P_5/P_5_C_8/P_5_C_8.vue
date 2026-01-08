<template>

  <div :style="componentStyle" @click="handleClick">

    <div :style="headerStyle">

      <span :style="labelStyle">{{ props.label }}</span>

      <div v-if="iconPath" :style="iconContainerStyle">

         <img :src="iconPath" style="width: 100%; height: 100%; object-fit: contain;" alt="icon" />

      </div>

    </div>



    <div :style="valueStyle">

      {{ props.value }}

    </div>



    <div :style="footerStyle" v-if="props.trend !== undefined">

      <span :style="trendLabelStyle">较上月</span>

      <span :style="trendValueStyle">

        <span :style="trendIconStyle">{{ trendIcon }}</span>

        {{ Math.abs(props.trend) }}%

      </span>

    </div>

  </div>

</template>



<script lang="ts" setup>

import { defineProps, defineEmits } from 'vue';

import { IProps } from './P_5_C_8_inside_Obj';

import { useControl } from './P_5_C_8_control';

import { useComponentStyles } from './P_5_C_8_inside_UI';

import { useTrendUtils } from './P_5_C_8_inside_utils';

import { P_5_C_8_U6_assets } from './P_5_C_8_U6_assets';



const props = defineProps<IProps>();

const emit = defineEmits(['click']);



const { handleClick } = useControl(props, emit);



const { 

  componentStyle, 

  headerStyle, 

  labelStyle, 

  iconContainerStyle,

  valueStyle, 

  footerStyle, 

  trendLabelStyle 

} = useComponentStyles(props);



const { trendValueStyle, trendIconStyle, trendIcon } = useTrendUtils(props);

const iconPath = P_5_C_8_U6_assets.iconPath;

</script>