export interface IProps {

  // CL_58 Space 属性接口

  direction?: 'vertical' | 'horizontal';

  size?: number | string | [number, number] | 'small' | 'middle' | 'large';

  align?: 'start' | 'end' | 'center' | 'baseline';

  wrap?: boolean;

  fill?: boolean;

}