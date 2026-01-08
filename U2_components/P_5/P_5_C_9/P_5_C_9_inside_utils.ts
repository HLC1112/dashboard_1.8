import { IChartData } from './P_5_C_9_inside_Obj';



export function useCardUtils() {

  const titleText = '合同金额趋势及完成情况';

  return { titleText };

}



export function useDataUtils() {

  const getMockData = (): IChartData => {

    return {

      xAxis: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],

      series: [150, 230, 224, 218, 135, 147, 260, 200, 300, 320, 350, 400]

    };

  };



  return { getMockData };

}