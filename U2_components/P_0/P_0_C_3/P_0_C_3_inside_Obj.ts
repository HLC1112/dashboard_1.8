export interface IProps {

  // 业务 Props

  loginType?: 'account' | 'verificationCode' | string;



  // CL_28 Form 库组件 Props

  layout?: 'horizontal' | 'vertical' | 'inline';

  size?: 'large' | 'default' | 'small';

  disabled?: boolean;

}