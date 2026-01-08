import { computed } from 'vue';

import { IProps } from './P_5_C_12_inside_Obj';



export function useProgressUtils(props: IProps) {

  const titleText = '回款计划完成率';

  const circleSize = 200;

  const strokeWidth = 12;

  const trackColor = '#F5F5F5';

  const progressColor = '#1890FF'; // CL_46 standard primary color



  // SVG Calculation for Circle

  const radius = 80;

  const circumference = 2 * Math.PI * radius;



  const percentage = computed(() => {

    if (!props.targetAmount || props.targetAmount === 0) return 0;

    const p = (props.completedAmount / props.targetAmount) * 100;

    return Math.min(Math.max(p, 0), 100); // Clamp between 0 and 100 for visual

  });



  const percentageText = computed(() => {

    return `${percentage.value.toFixed(1)}%`;

  });



  const strokeDashoffset = computed(() => {

    return circumference - (percentage.value / 100) * circumference;

  });



  const formatMoney = (val: number) => {

    return val.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  };



  return {

    titleText,

    circleSize,

    strokeWidth,

    trackColor,

    progressColor,

    circumference,

    strokeDashoffset,

    percentageText,

    formatMoney

  };

}