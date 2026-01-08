import { IProps, IEmit } from './P_0_C_11_inside_Obj';



export function useControl(props: IProps, emit: IEmit) {

  

  const handleClick = () => {

    // 触发切换模式事件，Payload为目标登录模式

    const target = props.targetMode || 'verificationCode';

    emit('changeMode', target);

  };



  return {

    handleClick,

  };

}