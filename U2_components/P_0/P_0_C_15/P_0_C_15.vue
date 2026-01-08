<template>

  <component

    :is="tag"

    :class="dividerClasses"

    :style="[componentStyle, dividerStyle]"

  >

    <slot>•</slot>

  </component>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_15_inside_Obj';

import { useControl } from './P_0_C_15_control';

import { useComponentStyles } from './P_0_C_15_inside_UI';

import { useDivider } from './P_0_C_15_inside_utils';



const props = defineProps<IProps>();



// 逻辑编排

useControl(props);



// 样式管理

const { componentStyle } = useComponentStyles(props);



// 库组件 CL_24 (Divider) 逻辑

const { tag, dividerClasses, dividerStyle } = useDivider(props);

</script>