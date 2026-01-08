import { computed, CSSProperties } from 'vue';

import { IProps } from './P_5_C_8_inside_Obj';



export function useTrendUtils(props: IProps) {

  const isTrendPositive = computed(() => (props.trend || 0) > 0);

  const isTrendZero = computed(() => (props.trend || 0) === 0);



  const trendValueStyle = computed((): CSSProperties => ({

    color: isTrendZero.value ? 'rgba(0,0,0,0.65)' : (isTrendPositive.value ? '#cf1322' : '#3f8600'),

    display: 'flex',

    alignItems: 'center',

  }));



  const trendIconStyle = computed((): CSSProperties => ({

    fontSize: '12px',

    marginRight: '4px',

    transform: isTrendPositive.value ? 'rotate(0deg)' : 'rotate(0deg)', // 可根据图标字体调整旋转

  }));



  const trendIcon = computed(() => {

    if (isTrendZero.value) return '-';

    return isTrendPositive.value ? '▲' : '▼';

  });



  return { trendValueStyle, trendIconStyle, trendIcon };

}