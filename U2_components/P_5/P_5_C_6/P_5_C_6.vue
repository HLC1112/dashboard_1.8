<template>

  <div :style="componentStyle">

    <div :style="inputWrapperStyle" @click="togglePicker">

      <span :style="textStyle">{{ displayDate }}</span>

      <div :style="iconStyle">📅</div>

    </div>

    

    <div v-if="state.isPickerVisible" :style="pickerPanelStyle">

      <div :style="presetItemStyle" @click="selectPreset('本月')">本月</div>

      <div :style="presetItemStyle" @click="selectPreset('上月')">上月</div>

      <div :style="presetItemStyle" @click="selectPreset('今年')">今年</div>

    </div>

  </div>

</template>



<script lang="ts" setup>

import { defineProps, defineEmits } from 'vue';

import { IProps } from './P_5_C_6_inside_Obj';

import { useControl } from './P_5_C_6_control';

import { useComponentStyles } from './P_5_C_6_inside_UI';

import { useDateUtils } from './P_5_C_6_inside_utils';

import { P_5_C_6_inside_State } from './P_5_C_6_inside_State';



const props = defineProps<IProps>();

const emit = defineEmits(['change']);

const state = P_5_C_6_inside_State;



const { togglePicker, selectPreset } = useControl(props, emit);

const { 

  componentStyle, 

  inputWrapperStyle, 

  textStyle, 

  iconStyle,

  pickerPanelStyle,

  presetItemStyle

} = useComponentStyles(props);

const { displayDate } = useDateUtils(props);



</script>