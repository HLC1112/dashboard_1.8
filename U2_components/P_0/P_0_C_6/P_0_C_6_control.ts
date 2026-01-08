import { IProps } from './P_0_C_6_inside_Obj';



export function useControl(props: IProps, emit: any) {

  

  // 处理输入框值变化，同步 v-model

  const handleInput = (event: Event) => {

    const target = event.target as HTMLInputElement;

    emit('update:modelValue', target.value);

  };



  // Behavior B-003: DISABLE standard context menu for copy/paste actions.

  // 禁用右键菜单，防止通过上下文菜单进行复制/粘贴操作

  const handleContextMenu = (event: MouseEvent) => {

    event.preventDefault();

    return false;

  };



  return {

    handleInput,

    handleContextMenu,

  };

}