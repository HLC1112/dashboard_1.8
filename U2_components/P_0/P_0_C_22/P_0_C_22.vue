<template>

  <div :class="containerClasses" :style="componentStyle">

    <component 

      :is="tag" 

      :src="props.logoSrc" 

      :class="imageClasses" 

      :style="imageStyle"

      alt="Logo"

    />

    <span :style="textStyle">悟空软件</span>

  </div>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_22_inside_Obj';

import { useControl } from './P_0_C_22_control';

import { useComponentStyles } from './P_0_C_22_inside_UI';

import { useImage } from './P_0_C_22_inside_utils';



const props = defineProps<IProps>();



// 逻辑编排

useControl(props);



// 样式管理

const { componentStyle, textStyle, containerClasses } = useComponentStyles(props);



// 库组件 CL_30 (Image) 逻辑

const { tag, imageClasses, imageStyle } = useImage(props);

</script>