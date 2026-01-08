<template>

  <component

    :is="tag"

    :class="buttonClasses"

    :style="[componentStyle, buttonStyle]"

    :disabled="disabled || loading"

    @click="handleClick"

  >

    <div v-if="loading" class="loading-spinner"></div>

    <span class="button-label"><slot>{{ props.label }}</slot></span>

  </component>

</template>



<script lang="ts" setup>

import { defineProps, defineEmits } from 'vue';

import { IProps } from './P_0_C_8_inside_Obj';

import { useControl } from './P_0_C_8_control';

import { useComponentStyles } from './P_0_C_8_inside_UI';

import { useButton } from './P_0_C_8_inside_utils';



const props = defineProps<IProps>();

const emit = defineEmits(['click']);



const { handleClick, loading, disabled } = useControl(props, emit);

const { componentStyle } = useComponentStyles(props);

const { tag, buttonClasses, buttonStyle } = useButton(props);

</script>