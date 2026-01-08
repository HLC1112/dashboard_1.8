import { computed } from 'vue';

import { IProps } from './P_5_C_6_inside_Obj';



export function useDateUtils(props: IProps) {

  const displayDate = computed(() => {

    if (props.dateRange && props.dateRange.length > 0) {

      return props.dateRange.join(' ~ ') || '本月';

    }

    return '本月';

  });



  return {

    displayDate

  };

}