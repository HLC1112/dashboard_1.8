<template>

  <div :class="spaceClasses" :style="spaceStyle">

    <P_0_C_10 />

    <P_0_C_11 />

  </div>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_9_inside_Obj';

import { useControl } from './P_0_C_9_control';

import { useSpace } from './P_0_C_9_inside_utils';

import P_0_C_10 from '../P_0_C_10/P_0_C_10.vue';

import P_0_C_11 from '../P_0_C_11/P_0_C_11.vue';



const props = defineProps<IProps>();



// 逻辑编排

useControl(props);



// 库组件 CL_58 (Space) 的实现逻辑

const { spaceClasses, spaceStyle } = useSpace(props);

</script>