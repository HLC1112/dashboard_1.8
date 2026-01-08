import { P_5_C_5_inside_State } from './P_5_C_5_inside_State';

import { IProps } from './P_5_C_5_inside_Obj';



export function useControl(props: IProps, emit: any) {

  

  const toggleDropdown = () => {

    P_5_C_5_inside_State.isOpen = !P_5_C_5_inside_State.isOpen;

  };



  const handleSelect = (value: string) => {

    emit('change', value);

    P_5_C_5_inside_State.isOpen = false;

  };



  // Close dropdown when clicking outside could be implemented here with a global listener

  // For simplicity in this architecture, we rely on toggle.



  return {

    toggleDropdown,

    handleSelect

  };

}