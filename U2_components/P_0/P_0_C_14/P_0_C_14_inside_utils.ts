import { computed, CSSProperties, Ref } from 'vue';

import { IProps } from './P_0_C_14_inside_Obj';



// 实现 CL_34 (Link) 库组件逻辑

export function useLink(props: IProps, isHovered: Ref<boolean>) {

  const tag = computed(() => 'a'); // 渲染为 a 标签或 span



  const linkClasses = computed(() => {

    const classes = ['p-0-c-14-link'];

    if (props.type) classes.push(`el-link--${props.type}`);

    if (props.disabled) classes.push('is-disabled');

    if (props.underline) classes.push('is-underline');

    return classes;

  });



  const linkStyle = computed((): CSSProperties => {

    // 基础样式 P_0_E_11

    const style: CSSProperties = {

      cursor: props.disabled ? 'not-allowed' : 'pointer',

      color: '#666666',

      fontSize: '12px', // 根据上下文通常链接字体较小

      textDecoration: 'none',

      transition: 'color 0.3s, text-decoration 0.3s',

    };



    // Hover 样式逻辑 (Behavior B-007)

    if (isHovered.value && !props.disabled) {

      style.color = '#333333'; // 加深颜色

      style.textDecoration = 'underline'; // 下划线

    }



    return style;

  });



  return { tag, linkClasses, linkStyle };

}