<template>

  <component

    :is="tag"

    :class="spaceClasses"

    :style="[componentStyle, spaceStyle]"

  >

    <slot></slot>

  </component>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_13_inside_Obj';

import { useControl } from './P_0_C_13_control';

import { useComponentStyles } from './P_0_C_13_inside_UI';

import { useSpace } from './P_0_C_13_inside_utils';



const props = defineProps<IProps>();



// 逻辑编排

useControl(props);



// 样式管理

const { componentStyle } = useComponentStyles(props);



// 库组件 CL_58 (Space) 逻辑

const { tag, spaceClasses, spaceStyle } = useSpace(props);

</script>