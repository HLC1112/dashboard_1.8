import { computed } from 'vue';

import { IProps } from './P_0_C_21_inside_Obj';

import { logoPath } from './P_0_C_21_U6_assets';



export function useControl(props: IProps) {

  // Behavior B-011: ON LOAD, APPLY position 'fixed', bottom '0' etc.

  // This logic is largely handled by CSS in inside_UI, but logic specific 

  // to the footer's behavior could go here.



  // 准备子组件 P_0_C_22 所需的 logo 资源

  const logoSrc = computed(() => logoPath);



  return {

    logoSrc

  };

}