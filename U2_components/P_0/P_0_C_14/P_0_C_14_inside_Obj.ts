export interface IProps {

  // 业务属性

  targetUrl?: string; // default: /reset-password



  // CL_34 Link 库组件属性

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default';

  underline?: boolean;

  disabled?: boolean;

  href?: string;

}