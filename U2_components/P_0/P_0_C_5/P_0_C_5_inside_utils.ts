import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_5_inside_Obj';



// 实现 CL_58 (Space) 库组件逻辑

export function useSpace(props: IProps) {

  const spaceClasses = computed(() => {

    return [

      'p-0-c-5-space',

      `p-0-c-5-space-${props.direction || 'horizontal'}`,

    ];

  });



  const spaceStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      display: 'inline-flex',

      width: '100%',

    };



    // Direction

    // 虽然是 Space 组件，但在 P_0_C_5 场景下，Input 和 Eye Icon 的布局较为特殊

    // 这里的 Space 逻辑作为容器基础，具体的叠加由 C7 的 absolute 覆盖

    const direction = props.direction || 'horizontal';

    style.flexDirection = direction === 'vertical' ? 'column' : 'row';



    // Align

    style.alignItems = props.align || 'center';



    // Wrap

    style.flexWrap = props.wrap ? 'wrap' : 'nowrap';



    // Gap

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

    }



    return style;

  });



  return { spaceClasses, spaceStyle };

}