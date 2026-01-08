import { reactive, CSSProperties } from 'vue';

import { IProps } from './P_0_C_17_inside_Obj';



export function useComponentStyles(props: IProps) {

  const componentStyle = reactive<CSSProperties>({

    // 作为背景装饰容器，应确保不遮挡主要内容交互

    // 子组件 (插画) 使用 fixed 定位，容器本身可以是 static 或 absolute

    position: 'absolute',

    top: 0,

    left: 0,

    width: '100%',

    height: '100%',

    zIndex: 0, // 背景层级

    pointerEvents: 'none', // 穿透点击，避免透明区域遮挡

    overflow: 'hidden', // 防止插画溢出导致滚动条

  });



  return { componentStyle };

}