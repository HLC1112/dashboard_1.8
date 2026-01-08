export interface IProps {

  // 点击后切换到的目标登录模式标识

  targetMode?: string;

}



export type IEmit = {

  (e: 'changeMode', payload: string): void;

};