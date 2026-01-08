<template>

  <component

    :is="tag"

    :class="containerClasses"

    :style="[componentStyle, containerStyle]"

  >

    <P_0_C_21>

      <P_0_C_22 :logoSrc="logoSrc" />

      <P_0_C_23 />

    </P_0_C_21>

  </component>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_20_inside_Obj';

import { useControl } from './P_0_C_20_control';

import { useComponentStyles } from './P_0_C_20_inside_UI';

import { useContainer } from './P_0_C_20_inside_utils';



// 引入子组件

import P_0_C_21 from '../P_0_C_21/P_0_C_21.vue';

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