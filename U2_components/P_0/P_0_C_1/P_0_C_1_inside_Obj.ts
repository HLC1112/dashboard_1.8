export interface IProps {

  // 业务属性

  title: string;

  animateOnLoad?: boolean;



  // CL_62 Text 库组件属性

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';

  size?: 'large' | 'default' | 'small';

  truncated?: boolean;

}