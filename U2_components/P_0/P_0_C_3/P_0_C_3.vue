<template>

  <component

    :is="tag"

    :class="formClasses"

    :style="[componentStyle, formStyle]"

    @submit.prevent="handleSubmit"

  >

    <P_0_C_4

      v-model="formData.account"

      placeholder="请输入账号"

    />



    <P_0_C_5

      v-if="props.loginType === 'account'"

      v-model="formData.password"

    />



    <P_0_C_8

      :loading="loading"

      @click="handleSubmit"

    >

      登录

    </P_0_C_8>

  </component>

</template>



<script lang="ts" setup>

import { defineProps, defineEmits } from 'vue';

import { IProps } from './P_0_C_3_inside_Obj';

import { useControl } from './P_0_C_3_control';

import { useComponentStyles } from './P_0_C_3_inside_UI';

import { useForm } from './P_0_C_3_inside_utils';



// 子组件引入

import P_0_C_4 from '../P_0_C_4/P_0_C_4.vue';

import P_0_C_5 from '../P_0_C_5/P_0_C_5.vue';

import P_0_C_8 from '../P_0_C_8/P_0_C_8.vue';



const props = defineProps<IProps>();

const emit = defineEmits(['submit']);



// 逻辑控制

const { formData, loading, handleSubmit } = useControl(props, emit);



// 样式管理

const { componentStyle } = useComponentStyles(props);



// 库组件 CL_28 (Form) 逻辑

const { tag, formClasses, formStyle } = useForm(props);

</script>