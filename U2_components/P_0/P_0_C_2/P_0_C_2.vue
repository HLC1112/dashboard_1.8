<template>

  <component :is="tag" :class="cardClasses" :style="[componentStyle, cardStyle]">

    <div :style="titleStyle">登录您的帐户</div>

    

    <P_0_C_3 
            :loginType="loginType" 
            @submit="handleLogin" 
        />

    <P_0_C_9 />

    <P_0_C_12 />

  </component>

</template>



<script lang="ts" setup>

import { defineProps, ref } from 'vue';

import { IProps } from './P_0_C_2_inside_Obj';

import { useControl } from './P_0_C_2_control';

import { useComponentStyles } from './P_0_C_2_inside_UI';

import { useCard } from './P_0_C_2_inside_utils';



// 引入子组件

import P_0_C_3 from '../P_0_C_3/P_0_C_3.vue';

import P_0_C_9 from '../P_0_C_9/P_0_C_9.vue';

import P_0_C_12 from '../P_0_C_12/P_0_C_12.vue';



const props = defineProps<IProps>();

const loginType = ref('account');

// 逻辑编排

useControl(props);



// 样式管理

const { componentStyle, titleStyle } = useComponentStyles(props);



// 库组件 CL_12 (Card) 逻辑

const { tag, cardClasses, cardStyle } = useCard(props);

</script>