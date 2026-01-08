export interface IAlertItem {

  customerId: string;

  customerName: string;

  daysUncontacted: number;

}



export interface IProps {

  alertList: IAlertItem[];

}