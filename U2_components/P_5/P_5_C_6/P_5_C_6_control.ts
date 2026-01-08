import { P_5_C_6_inside_State } from './P_5_C_6_inside_State';

import { IProps } from './P_5_C_6_inside_Obj';



export function useControl(props: IProps, emit: any) {

  

  const togglePicker = () => {

    P_5_C_6_inside_State.isPickerVisible = !P_5_C_6_inside_State.isPickerVisible;

  };



  const selectPreset = (preset: string) => {

    // Logic to convert preset to date range would go here

    // For demo, we just simulate a change event

    const mockRange = preset === '本月' ? ['2025-12-01', '2025-12-31'] : ['2025-01-01', '2025-12-31'];

    

    emit('change', mockRange);

    P_5_C_6_inside_State.isPickerVisible = false;

  };



  return {

    togglePicker,

    selectPreset

  };

}