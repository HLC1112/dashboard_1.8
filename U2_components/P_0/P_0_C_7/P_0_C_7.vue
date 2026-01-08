<template>

  <div :style="componentStyle" @click="handleClick">

    <img 

      :src="iconPath" 

      alt="Toggle Password Visibility" 

      :style="iconStyle"

    />

  </div>

</template>



<script lang="ts" setup>

import { defineProps, defineEmits } from 'vue';

import { IProps } from './P_0_C_7_inside_Obj';

import { useControl } from './P_0_C_7_control';

import { useComponentStyles } from './P_0_C_7_inside_UI';

import { useIcon } from './P_0_C_7_inside_utils';



const props = defineProps<IProps>();

const emit = defineEmits(['toggle']);



const { handleClick } = useControl(props, emit);

const { componentStyle } = useComponentStyles(props);

const { iconPath, iconStyle } = useIcon(props);

</script>