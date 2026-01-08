<template>

  <component

    :is="tag"

    :class="linkClasses"

    :style="[componentStyle, linkStyle]"

    @click="handleClick"

    @mouseenter="handleMouseEnter"

    @mouseleave="handleMouseLeave"

  >

    <slot>忘记密码</slot>

  </component>

</template>



<script lang="ts" setup>

import { defineProps, defineEmits } from 'vue';

import { IProps } from './P_0_C_14_inside_Obj';

import { useControl } from './P_0_C_14_control';

import { useComponentStyles } from './P_0_C_14_inside_UI';

import { useLink } from './P_0_C_14_inside_utils';



const props = defineProps<IProps>();

const emit = defineEmits(['navigate']);



// 逻辑编排：处理点击跳转及Hover交互

const { handleClick, handleMouseEnter, handleMouseLeave, isHovered } = useControl(props, emit);



// 样式管理

const { componentStyle } = useComponentStyles(props);



// 库组件 CL_34 (Link) 逻辑

const { tag, linkClasses, linkStyle } = useLink(props, isHovered);

</script>