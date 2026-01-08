import { computed, CSSProperties } from 'vue';

import { IProps } from './P_5_C_16_inside_Obj';



export function useTagUtils(props: IProps) {

  

  // Logic based on prop description: ">30 days is red"

  // Default style from YAML: color: #FAAD14 (Orange)

  const dynamicTagStyle = computed((): CSSProperties => {

    const isCritical = (props.days || 0) > 30;

    

    return {

      color: isCritical ? '#F5222D' : '#FAAD14', // Red or Orange

      borderColor: isCritical ? '#FFA39E' : '#FFE58F',

      backgroundColor: isCritical ? '#FFF1F0' : '#FFFBE6',

    };

  });



  const displayText = computed(() => {

    return `超过 ${props.days} 天未联系`;

  });



  return {

    dynamicTagStyle,

    displayText

  };

}