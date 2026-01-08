<template>

  <component

    :is="tag"

    :class="inputClasses"

    :style="[componentStyle, inputStyle]"

    :value="props.modelValue"

    :placeholder="props.placeholder"

    @input="handleInput"

    @focus="handleFocus"

    @blur="handleBlur"

  />

</template>



<script lang="ts" setup>

import { defineProps, defineEmits } from 'vue';

import { IProps } from './P_0_C_4_inside_Obj';

import { useControl } from './P_0_C_4_control';

import { useComponentStyles } from './P_0_C_4_inside_UI';

import { useInput } from './P_0_C_4_inside_utils';



const props = defineProps<IProps>();

const emit = defineEmits(['update:modelValue', 'blur']);



// 逻辑编排：处理输入、聚焦、失焦及验证逻辑

const { handleInput, handleFocus, handleBlur, isFocused, hasError } = useControl(props, emit);



// 样式管理

const { componentStyle } = useComponentStyles(props);



// 工具集成：实现 CL_31 Input 库组件样式逻辑

const { tag, inputClasses, inputStyle } = useInput(props, isFocused, hasError);

</script>