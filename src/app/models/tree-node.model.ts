export interface TreeNode {
  id: number;
  name: string;
  refMenuId: number | null;
  orderNum: number | null;
  children?: TreeNode[];
  expanded?: boolean;
}

export interface MenuResponse {
  status: boolean;
  data: ApiMenuItem[];
  error?: string;
  additionalData?: any;
  data2?: any;
  toSync?: any[];
  exception?: any;
}

export interface ApiMenuItem {
  id: number;
  refGroup?: number | null;
  name: string;
  objectName?: string | null;
  refMenuId: number | null;
  orderNum?: number | null;
  type?: string | null;
  menuPath?: string | null;
  remarks?: string | null;
  isActive?: boolean;
  entDate?: string | null;
  entUser?: string | null;
  entTerm?: string | null;
  updDate?: string | null;
  updUser?: string | null;
  updTerm?: string | null;
  menuIcon?: string | null;
  refGroupNavigation?: unknown;
  tblRoleWiseMenu?: unknown[];
}
