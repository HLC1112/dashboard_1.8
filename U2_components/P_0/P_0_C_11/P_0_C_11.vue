<template>

  <div class="p-0-c-11-container">

    <button 

      :style="elementStyle" 

      @click="handleClick"

    >

      {{ textContent }}

    </button>

  </div>

</template>



<script lang="ts" setup>

import { defineProps, defineEmits } from 'vue';

import { IProps, IEmit } from './P_0_C_11_inside_Obj';

import { useControl } from './P_0_C_11_control';

import { useComponentStyles } from './P_0_C_11_inside_UI';

import { useComponentUtils } from './P_0_C_11_inside_utils';



const props = defineProps<IProps>();

const emit = defineEmits<IEmit>();



// 逻辑控制

const { handleClick } = useControl(props, emit);



// 样式管理

const { elementStyle } = useComponentStyles(props);



// 工具类（文本内容等）

const { textContent } = useComponentUtils();

</script>