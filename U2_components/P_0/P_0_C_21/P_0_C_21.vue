<template>

  <component

    :is="tag"

    :class="containerClasses"

    :style="[componentStyle, containerStyle]"

  >

    <P_0_C_22 :logoSrc="logoSrc" />

    <P_0_C_23 />

  </component>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_21_inside_Obj';

import { useControl } from './P_0_C_21_control';

import { useComponentStyles } from './P_0_C_21_inside_UI';

import { useContainer } from './P_0_C_21_inside_utils';

import { P_0_C_21_U6_assets } from './P_0_C_21_U6_assets';



// 引入子组件

import P_0_C_22 from '../P_0_C_22/P_0_C_22.vue';

import P_0_C_23 from '../P_0_C_23/P_0_C_23.vue';



const props = defineProps<IProps>();



// 逻辑编排

const { logoSrc } = useControl(props);



// 样式管理

const { componentStyle } = useComponentStyles(props);



// 库组件 CL_18 (Container) 逻辑

const { tag, containerClasses, containerStyle } = useContainer(props);

</script>