export interface IRankingItem {

  userId?: string;

  name: string;

  amount: number | string;

  progress?: number; // 进度

  avatar?: string;

}



export interface IProps {

  rankingList?: IRankingItem[];

}