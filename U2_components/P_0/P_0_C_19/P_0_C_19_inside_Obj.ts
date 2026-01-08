export interface IProps {

  // 业务属性

  hideWidthThreshold?: number;



  // CL_30 Image 库组件属性

  src?: string; // 虽然通常是内部定死，但也支持外部覆盖

  fit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';

  lazy?: boolean;

  width?: string | number;

  height?: string | number;

}