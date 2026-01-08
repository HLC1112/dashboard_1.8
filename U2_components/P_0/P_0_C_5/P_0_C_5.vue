<template>

  <div :class="spaceClasses" :style="[componentStyle, spaceStyle]">

    <P_0_C_6 

      :modelValue="props.modelValue"

      :showPassword="showPassword"

      @update:modelValue="handleUpdateValue"

    />

    <P_0_C_7 

      :showPassword="showPassword"

      @click="handleToggle"

    />

  </div>

</template>



<script lang="ts" setup>

import { defineProps, defineEmits } from 'vue';

import { IProps } from './P_0_C_5_inside_Obj';

import { useControl } from './P_0_C_5_control';

import { useComponentStyles } from './P_0_C_5_inside_UI';

import { useSpace } from './P_0_C_5_inside_utils';

import P_0_C_6 from '../P_0_C_6/P_0_C_6.vue';

import P_0_C_7 from '../P_0_C_7/P_0_C_7.vue';



const props = defineProps<IProps>();

const emit = defineEmits(['update:modelValue']);



// 逻辑编排：管理显隐状态及数据透传

const { showPassword, handleToggle, handleUpdateValue } = useControl(props, emit);



// 样式管理

const { componentStyle } = useComponentStyles(props);



// 库组件 CL_58 (Space) 布局逻辑

const { spaceClasses, spaceStyle } = useSpace(props);

</script>