import { reactive } from 'vue';

export const state = reactive({
  chartType: 'line' as 'line' | 'bar',
  xAxisData: [] as string[],
  seriesData: [] as number[],
});

export const P_99_C_1_inside_State = { state };