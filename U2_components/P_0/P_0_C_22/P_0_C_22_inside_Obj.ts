export interface IProps {

  // 业务属性

  logoSrc: string;



  // CL_30 Image 库组件属性

  fit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';

  lazy?: boolean;

  width?: string | number;

  height?: string | number;

}