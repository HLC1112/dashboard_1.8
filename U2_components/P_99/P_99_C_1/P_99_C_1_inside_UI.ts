import { reactive, CSSProperties } from 'vue';
import { IProps } from './P_99_C_1_inside_Obj';

export function useComponentStyles(props: IProps) {
  const componentStyle = reactive<CSSProperties>({
    position: 'absolute',
    left: '40px',   
    top: '150px',   
    width: '600px',
    height: '350px',
    boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
    zIndex: 5,     
    backgroundColor: '#ffffff'
  });

  return { componentStyle };
}