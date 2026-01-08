import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_13_inside_Obj';



// 实现 CL_58 (Space) 库组件逻辑

export function useSpace(props: IProps) {

  const tag = computed(() => 'div');



  const spaceClasses = computed(() => {

    const classes = ['p-0-c-13-space'];

    const direction = props.direction || 'horizontal'; // 默认为水平排列

    classes.push(`p-0-c-13-space-${direction}`);

    

    if (props.wrap) {

      classes.push('is-wrap');

    }

    return classes;

  });



  const spaceStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      display: 'inline-flex',

      flexDirection: props.direction === 'vertical' ? 'column' : 'row',

      alignItems: props.align || 'center', // 默认居中对齐

    };



    // Gap 处理

    // 这里的子组件 (P_0_E_12) 自带 margin，因此 Space 的 gap 可设为 0 或根据 size 属性动态计算

    if (props.size) {

      if (typeof props.size === 'number') {

        style.gap = `${props.size}px`;

      } else if (typeof props.size === 'string') {

        const map: Record<string, string> = {

            small: '8px',

            middle: '16px',

            large: '24px'

        };

        style.gap = map[props.size] || props.size;

      }

    } else {

      style.gap = '0px'; // 默认无额外间距，依赖子元素 margin

    }



    return style;

  });



  return { tag, spaceClasses, spaceStyle };

}