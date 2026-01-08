<template>

  <component

    :is="tag"

    :class="containerClasses"

    :style="[componentStyle, containerStyle]"

  >

    <P_0_C_18 />

    <P_0_C_19 />

  </component>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_17_inside_Obj';

import { useControl } from './P_0_C_17_control';

import { useComponentStyles } from './P_0_C_17_inside_UI';

import { useContainer } from './P_0_C_17_inside_utils';



// 引入子组件

import P_0_C_18 from '../P_0_C_18/P_0_C_18.vue';

import P_0_C_19 from '../P_0_C_19/P_0_C_19.vue';



const props = defineProps<IProps>();



// 逻辑编排

useControl(props);



// 样式管理

const { componentStyle } = useComponentStyles(props);



// 库组件 CL_18 (Container) 逻辑

const { tag, containerClasses, containerStyle } = useContainer(props);

</script>