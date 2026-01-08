<template>

  <component

    :is="tag"

    v-show="isVisible"

    :src="imageSrc"

    :class="imageClasses"

    :style="[componentStyle, imageStyle, parallaxStyle]"

    alt="Left Atmosphere Illustration"

  />

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_18_inside_Obj';

import { useControl } from './P_0_C_18_control';

import { useComponentStyles } from './P_0_C_18_inside_UI';

import { useImage } from './P_0_C_18_inside_utils';



const props = defineProps<IProps>();



// 逻辑编排：处理响应式显示/隐藏及视差效果

const { isVisible, imageSrc, parallaxStyle } = useControl(props);



// 样式管理：P_0_E_14 布局样式

const { componentStyle } = useComponentStyles(props);



// 库组件 CL_30 (Image) 逻辑

const { tag, imageClasses, imageStyle } = useImage(props);

</script>