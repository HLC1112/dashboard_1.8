import { computed } from 'vue';

import { IProps } from './P_0_C_20_inside_Obj';

import { logoPath } from './P_0_C_20_U6_assets';



export function useControl(props: IProps) {

  // P_0_C_20 是页脚区域的顶级逻辑容器

  // 负责向子组件 P_0_C_22 提供数据（如Logo路径）

  const logoSrc = computed(() => logoPath);



  return {

    logoSrc

  };

}