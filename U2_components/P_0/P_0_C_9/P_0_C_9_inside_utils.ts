import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_9_inside_Obj';



// 实现 CL_58 (Space) 库组件逻辑

export function useSpace(props: IProps) {

  

  const spaceClasses = computed(() => {

    return [

      'p-0-c-9-space',

      `p-0-c-9-space-${props.direction || 'vertical'}`, // 默认为垂直布局以适应 P_0_C_9 场景

    ];

  });



  const spaceStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      display: 'inline-flex',

      width: '100%', // 适应容器宽度

    };



    // Direction

    // 强制默认为垂直，因为是分隔符和按钮的组合，但也支持 props 覆盖

    const direction = props.direction || 'vertical';

    style.flexDirection = direction === 'vertical' ? 'column' : 'row';



    // Align

    if (props.align) {

      style.alignItems = props.align;

    }



    // Wrap

    style.flexWrap = props.wrap ? 'wrap' : 'nowrap';



    // Gap (Size)

    // 根据 YAML P_0_E_8 的 margin: 15px 0，我们可以在此设置默认 gap 或由子组件 margin 控制

    // 这里实现通用的 Space gap 逻辑

    if (props.size) {

      if (typeof props.size === 'number') {

        style.gap = `${props.size}px`;

      } else if (Array.isArray(props.size)) {

        style.gap = `${props.size[0]}px ${props.size[1]}px`;

      } else if (typeof props.size === 'string') {

        const map: Record<string, string> = {

            small: '8px',

            middle: '16px',

            large: '24px'

        };

        style.gap = map[props.size] || props.size;

      }

    } else {

        // 默认无额外 gap，依赖子组件 P_0_C_10 (分隔符) 的 margin

        style.gap = '0px';

    }



    // Fill

    if (props.fill) {

      style.display = 'flex';

    }



    return style;

  });



  return { spaceClasses, spaceStyle };

}