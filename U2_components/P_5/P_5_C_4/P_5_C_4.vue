<template>

  <div :style="componentStyle">

    <P_5_C_5 

      :scopeValue="state.scope"

      @change="handleScopeChange"

    />



    <P_5_C_6 

      :dateRange="state.dateRange"

      @change="handleDateChange"

    />

  </div>

</template>



<script lang="ts" setup>

import { defineProps, defineEmits } from 'vue';

import { IProps } from './P_5_C_4_inside_Obj';

import { useControl } from './P_5_C_4_control';

import { useComponentStyles } from './P_5_C_4_inside_UI';

import { P_5_C_4_inside_State } from './P_5_C_4_inside_State';



// Import Child Components

import P_5_C_5 from '../P_5_C_5/P_5_C_5.vue';

import P_5_C_6 from '../P_5_C_6/P_5_C_6.vue';



const props = defineProps<IProps>();

const emit = defineEmits(['search']);

const state = P_5_C_4_inside_State;



const { handleScopeChange, handleDateChange } = useControl(props, emit);

const { componentStyle } = useComponentStyles(props);

</script>