// 定义单个数据集结构
export interface IChartDataset {
  name: string;
  data: number[];
}

// 定义完整图表数据结构
export interface IChartData {
  xAxis: string[];
  datasets: IChartDataset[];
}

// 组件 Props
export interface IProps {
  chartData?: IChartData;
}