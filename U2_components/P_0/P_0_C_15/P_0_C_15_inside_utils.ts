import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_15_inside_Obj';



// 实现 CL_24 (Divider) 库组件逻辑

export function useDivider(props: IProps) {

  // 在当前上下文中，分隔符表现为文本点，使用 span 标签

  const tag = computed(() => 'span');



  const dividerClasses = computed(() => {

    const classes = ['p-0-c-15-divider'];

    if (props.direction) {

      classes.push(`el-divider--${props.direction}`);

    }

    return classes;

  });



  const dividerStyle = computed((): CSSProperties => {

    const style: CSSProperties = {};

    

    // 如果作为标准 Divider 线条使用时的样式逻辑（虽然此处主要是文本点）

    if (props.borderStyle) {

      style.borderStyle = props.borderStyle;

    }



    return style;

  });



  return { tag, dividerClasses, dividerStyle };

}