import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_7_inside_Obj';



export function useIcon(props: IProps) {

  // Implementation of CL_29 Icon logic for this specific component

  const iconPath = computed(() => '/static/images/P_0/P_0_E_6.png');



  const iconStyle = computed((): CSSProperties => {

    return {

      width: '100%',

      height: '100%',

      objectFit: 'contain',

      opacity: props.isOpen ? 1 : 0.6, // Visual feedback for state

    };

  });



  return { iconPath, iconStyle };

}