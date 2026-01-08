export interface IProps {

  loading?: boolean;

  label?: string;

  // 标准按钮属性

  disabled?: boolean;

  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text';

  size?: 'large' | 'default' | 'small';

}