<template>
  <div class="p-0-page" :style="pageStyle">
    <P_0_C_17 />
    <P_0_C_1 />
    <P_0_C_2 />
    <P_0_C_20 />

   <!-- <P_99_C_1 
      title="合同金额目标"
      subtitle="本人及下属 | 本月"
    /> -->
  </div>
</template>

<script lang="ts" setup>
import { useViewportScaler } from '../U7_utils/Z_1';

import P_0_C_1 from '../U2_components/P_0/P_0_C_1/P_0_C_1.vue';
import P_0_C_2 from '../U2_components/P_0/P_0_C_2/P_0_C_2.vue';
import P_0_C_17 from '../U2_components/P_0/P_0_C_17/P_0_C_17.vue';
import P_0_C_20 from '../U2_components/P_0/P_0_C_20/P_0_C_20.vue';

// 引入路径更新为 P_99
// import P_99_C_1 from '../U2_components/P_99/P_99_C_1/P_99_C_1.vue';

const { pageStyle } = useViewportScaler(1920, 1080);
</script>

<style scoped>
.p-0-page {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #FFFFFF;
  overflow: hidden;
  z-index: 0;
}
</style>