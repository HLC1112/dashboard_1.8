import { IProps } from './P_0_C_7_inside_Obj';



export function useControl(props: IProps, emit: any) {

  const handleClick = () => {

    emit('toggle', !props.isOpen);

  };



  return {

    handleClick,

  };

}