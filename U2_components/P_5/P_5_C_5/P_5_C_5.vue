<template>

  <div :style="componentStyle" ref="rootRef">

    <div :style="triggerStyle" @click="toggleDropdown">

      <span :style="textStyle">{{ displayText }}</span>

      <span :style="iconStyle">▼</span>

    </div>



    <div v-if="state.isOpen" :style="dropdownStyle">

      <div 

        v-for="option in options" 

        :key="option.value" 

        :style="optionStyle"

        @click="handleSelect(option.value)"

      >

        {{ option.label }}

      </div>

    </div>

  </div>

</template>



<script lang="ts" setup>

import { defineProps, defineEmits, ref } from 'vue';

import { IProps } from './P_5_C_5_inside_Obj';

import { useControl } from './P_5_C_5_control';

import { useComponentStyles } from './P_5_C_5_inside_UI';

import { useSelectUtils } from './P_5_C_5_inside_utils';

import { P_5_C_5_inside_State } from './P_5_C_5_inside_State';



const props = defineProps<IProps>();

const emit = defineEmits(['change']);

const rootRef = ref(null);

const state = P_5_C_5_inside_State;



const { toggleDropdown, handleSelect } = useControl(props, emit);

const { componentStyle, triggerStyle, textStyle, iconStyle, dropdownStyle, optionStyle } = useComponentStyles(props);

const { displayText, options } = useSelectUtils(props);



</script>