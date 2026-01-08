<template>

  <component

    :is="tag"

    :class="inputClasses"

    :style="[componentStyle, inputStyle]"

    :type="inputType"

    :value="modelValue"

    :placeholder="props.placeholder || '请输入密码'"

    @input="handleInput"

    @contextmenu="handleContextMenu"

  />

</template>



<script lang="ts" setup>

import { defineProps, defineEmits } from 'vue';

import { IProps } from './P_0_C_6_inside_Obj';

import { useControl } from './P_0_C_6_control';

import { useComponentStyles } from './P_0_C_6_inside_UI';

import { useInput } from './P_0_C_6_inside_utils';



const props = defineProps<IProps>();

const emit = defineEmits(['update:modelValue']);



// 逻辑编排：处理输入事件、禁止右键菜单等业务逻辑

const { handleInput, handleContextMenu } = useControl(props, emit);



// 样式管理：组件定位与基础样式

const { componentStyle } = useComponentStyles(props);



// 工具集成：实现 CL_31 Input 库组件逻辑，计算 type 和 class

const { tag, inputClasses, inputStyle, inputType } = useInput(props);

</script>