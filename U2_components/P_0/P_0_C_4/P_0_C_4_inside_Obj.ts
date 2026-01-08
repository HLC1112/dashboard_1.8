export interface IProps {

  modelValue: string;

  placeholder?: string;

  errorMessage?: string; // 外部传入的错误信息

  disabled?: boolean;

  readonly?: boolean;

  size?: 'large' | 'default' | 'small';

}