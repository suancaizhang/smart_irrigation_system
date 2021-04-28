export type TableListItem = {
  key: number;
  disabled?: boolean;
  href: string;
  avatar: string;
  name: string;
  owner: string;
  desc: string;
  callNo: number;
  status: string;
  updatedAt: Date;
  createdAt: Date;
  progress: number;
  business: string;
  group: string;
  adminName: string;
  email: string;
  mobile: string;
  maxUser: number;
  role: string;
};

export type TableListPagination = {
  total: number;
  pageSize: number;
  current: number;
};

export type TableListData = {
  list: TableListItem[];
  pagination: Partial<TableListPagination>;
};

export type TableListParams = {
  status?: string;
  name?: string;
  desc?: string;
  key?: number;
  pageSize?: number;
  current?: number;
  filter?: Record<string, any[]>;
  sorter?: Record<string, any>;
};

export type IProps = {
  row?: TableListItem;
  createFormColumns: ProColumns<TableListItem>[]; 
  updateModalVisible: boolean;
  stepFormValues?: any;
  delItem: TableListItem[];
  formTitle: string;
  formType: string;
  onSetRow: (Itype: any) => void; // 侧滑打开详情
  onEidtCancel: (Itype: boolean) => void;
  onSetStepFormValues: (Item: any) => void; // 编辑回填数据
};
