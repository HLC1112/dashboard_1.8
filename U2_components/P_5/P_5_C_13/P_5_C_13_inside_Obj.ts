export interface ITableRow {

  id?: string;

  category: string; // e.g. "新增客户", "商机转化"

  count: number | string;

  amount: number | string;

  status?: string;

}



export interface IProps {

  tableData: ITableRow[];

}