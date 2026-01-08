<template>

  <component

    :is="tag"

    :class="spaceClasses"

    :style="[componentStyle, spaceStyle]"

  >

    <P_0_C_13>

      <P_0_C_14 />

      <P_0_C_15 />

      <P_0_C_16 />

    </P_0_C_13>

  </component>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_12_inside_Obj';

import { useControl } from './P_0_C_12_control';

import { useComponentStyles } from './P_0_C_12_inside_UI';

import { useSpace } from './P_0_C_12_inside_utils';



// 引入子组件

import P_0_C_13 from '../P_0_C_13/P_0_C_13.vue';

import P_0_C_14 from '../P_0_C_14/P_0_C_14.vue';

import P_0_C_15 from '../P_0_C_15/P_0_C_15.vue';

import P_0_C_16 from '../P_0_C_16/P_0_C_16.vue';



const props = defineProps<IProps>();



// 逻辑编排

useControl(props);



// 样式管理

const { componentStyle } = useComponentStyles(props);



// 库组件 CL_58 (Space) 逻辑

const { tag, spaceClasses, spaceStyle } = useSpace(props);

</script>