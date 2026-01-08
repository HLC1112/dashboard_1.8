<template>

  <div class="p-0-c-10-container">

    <div :style="elementStyle">

      {{ textContent }}

    </div>

  </div>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_0_C_10_inside_Obj';

import { useControl } from './P_0_C_10_control';

import { useComponentStyles } from './P_0_C_10_inside_UI';

import { useComponentUtils } from './P_0_C_10_inside_utils';



const props = defineProps<IProps>();



// 逻辑控制

useControl(props);



// 样式管理

const { elementStyle } = useComponentStyles(props);



// 工具类（文本内容等）

const { textContent } = useComponentUtils();

</script>