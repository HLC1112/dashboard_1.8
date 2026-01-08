<template>

  <div :style="componentStyle">

    <span :style="[tagBaseStyle, dynamicTagStyle]">

      {{ displayText }}

    </span>

  </div>

</template>



<script lang="ts" setup>

import { defineProps } from 'vue';

import { IProps } from './P_5_C_16_inside_Obj';

import { useControl } from './P_5_C_16_control';

import { useComponentStyles } from './P_5_C_16_inside_UI';

import { useTagUtils } from './P_5_C_16_inside_utils';



const props = defineProps<IProps>();



useControl(props);



const { componentStyle, tagBaseStyle } = useComponentStyles(props);

const { dynamicTagStyle, displayText } = useTagUtils(props);

</script>