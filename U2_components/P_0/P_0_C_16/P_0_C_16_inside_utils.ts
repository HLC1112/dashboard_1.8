import { computed, CSSProperties, Ref } from 'vue';

import { IProps } from './P_0_C_16_inside_Obj';



// 实现 CL_34 (Link) 库组件逻辑

export function useLink(props: IProps, isHovered: Ref<boolean>) {

  const tag = computed(() => 'a'); // 通常 Link 渲染为 a 标签或 span



  const linkClasses = computed(() => {

    const classes = ['p-0-c-16-link'];

    if (props.type) classes.push(`el-link--${props.type}`);

    if (props.disabled) classes.push('is-disabled');

    if (props.underline) classes.push('is-underline');

    return classes;

  });



  const linkStyle = computed((): CSSProperties => {

    // 基础样式 P_0_E_13

    const style: CSSProperties = {

      cursor: props.disabled ? 'not-allowed' : 'pointer',

      color: '#666666',

      fontSize: '14px', // 默认字体大小

      textDecoration: 'none',

      transition: 'color 0.3s',

    };



    // Hover 变色逻辑 (Note: Hover变色)

    if (isHovered.value && !props.disabled) {

      style.color = '#1890FF'; // 品牌色作为 hover 颜色

      // 如果需要下划线

      // style.textDecoration = 'underline';

    }



    return style;

  });



  return { tag, linkClasses, linkStyle };

}