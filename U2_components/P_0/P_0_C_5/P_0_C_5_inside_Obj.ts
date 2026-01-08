export interface IProps {

  modelValue: string;

  // CL_58 Space 属性

  direction?: 'vertical' | 'horizontal';

  size?: number | string | [number, number] | 'small' | 'middle' | 'large';

  align?: 'start' | 'end' | 'center' | 'baseline';

  wrap?: boolean;

}