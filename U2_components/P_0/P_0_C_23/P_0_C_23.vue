<template>

  <component

    :is="tag"

    :class="textClasses"

    :style="[componentStyle, textStyle]"

  >

    {{ props.content }}

  </component>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_23_inside_Obj';

import { useControl } from './P_0_C_23_control';

import { useComponentStyles } from './P_0_C_23_inside_UI';

import { useText } from './P_0_C_23_inside_utils';



const props = defineProps<IProps>();



// 逻辑编排

useControl(props);



// 样式管理

const { componentStyle } = useComponentStyles(props);



// 库组件 CL_62 (Text) 逻辑

const { tag, textClasses, textStyle } = useText(props);

</script>