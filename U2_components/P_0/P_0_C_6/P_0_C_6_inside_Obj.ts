export interface IProps {

  // 核心数据绑定

  modelValue: string;

  // 控制显示明文还是密文

  showPassword?: boolean;

  

  // 库组件 CL_31 Input 标准属性

  placeholder?: string;

  disabled?: boolean;

  readonly?: boolean;

  size?: 'large' | 'default' | 'small';

}