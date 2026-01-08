<template>

  <component

    :is="tag"

    :class="textClasses"

    :style="[componentStyle, textStyle]"

  >

    {{ props.title }}

  </component>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_1_inside_Obj';

import { useControl } from './P_0_C_1_control';

import { useComponentStyles } from './P_0_C_1_inside_UI';

import { useText } from './P_0_C_1_inside_utils';



const props = defineProps<IProps>();



// 逻辑编排

useControl(props);



// 样式管理：组件容器定位

const { componentStyle } = useComponentStyles(props);



// 工具集成：CL_62 Text 库组件逻辑及动画类名计算

const { tag, textClasses, textStyle } = useText(props);

</script>



<style scoped>

@keyframes slideInDown {

  from {

    transform: translate3d(0, -100%, 0);

    opacity: 0;

  }

  to {

    transform: translate3d(0, 0, 0);

    opacity: 1;

  }

}



.slide-in-down {

  animation-name: slideInDown;

  animation-duration: 1s;

  animation-fill-mode: both;

}

</style>