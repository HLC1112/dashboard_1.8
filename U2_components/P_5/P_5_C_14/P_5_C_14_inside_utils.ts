import { computed, CSSProperties } from 'vue';



// 模拟 CL_12 Card 的相关工具逻辑

export function useCardUtils() {

  // 此处可放置处理 Card 特定逻辑的辅助函数

  return {};

}



export function useListUtils() {

  const titleText = '排行榜 (回款金额)';



  // 处理前三名的样式逻辑

  const getRankStyle = (index: number): CSSProperties => {

    const baseStyle: CSSProperties = {

      width: '20px',

      height: '20px',

      lineHeight: '20px',

      textAlign: 'center',

      borderRadius: '50%',

      marginRight: '16px',

      fontSize: '12px',

      fontWeight: 600,

      color: '#333',

      backgroundColor: '#f5f5f5', // 默认背景

    };



    if (index === 0) {

      baseStyle.backgroundColor = '#314659';

      baseStyle.color = '#fff';

    } else if (index === 1) {

      baseStyle.backgroundColor = '#314659'; // 可根据设计调整银色

      baseStyle.color = '#fff';

      baseStyle.opacity = 0.8;

    } else if (index === 2) {

      baseStyle.backgroundColor = '#314659'; // 可根据设计调整铜色

      baseStyle.color = '#fff';

      baseStyle.opacity = 0.6;

    }



    return baseStyle;

  };



  return { titleText, getRankStyle };

}