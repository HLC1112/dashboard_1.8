import { IProps } from './P_5_C_8_inside_Obj';

import { appNavigate } from '../../../U5_router/U5_router';



export function useControl(props: IProps, emit: any) {

  

  const handleClick = () => {

    // 触发组件事件规约中的 click 事件

    emit('click', { metricType: props.label });

    

    // 示例：跳转到对应的详情报表页，具体页面ID需根据业务配置

    // 这里假设跳转到销售简报详情页 P_5_Detail

    appNavigate('P_5_Detail'); 

  };



  return {

    handleClick

  };

}