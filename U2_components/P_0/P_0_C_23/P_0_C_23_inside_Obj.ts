export interface IProps {

  // 描述文本内容

  content?: string;

  

  // CL_62 Text 库组件属性

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info';

  size?: 'large' | 'default' | 'small';

  truncated?: boolean;

}