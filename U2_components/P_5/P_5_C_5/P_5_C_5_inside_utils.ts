import { computed } from 'vue';

import { IProps, IOption } from './P_5_C_5_inside_Obj';



export function useSelectUtils(props: IProps) {

  const options: IOption[] = [

    { label: '本人及下属', value: 'all' },

    { label: '仅本人', value: 'self' },

    { label: '全公司', value: 'company' },

  ];



  const displayText = computed(() => {

    const selected = options.find(opt => opt.value === props.scopeValue);

    return selected ? selected.label : options[0].label;

  });



  return {

    displayText,

    options

  };

}