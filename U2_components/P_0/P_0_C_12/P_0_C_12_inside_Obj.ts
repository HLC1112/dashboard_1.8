export interface IProps {

  // CL_58 Space 库组件属性

  direction?: 'vertical' | 'horizontal';

  size?: number | string | [number, number] | 'small' | 'middle' | 'large';

  align?: 'start' | 'end' | 'center' | 'baseline';

  wrap?: boolean;

}