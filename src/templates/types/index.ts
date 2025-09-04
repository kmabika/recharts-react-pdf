import { Column } from "../components/PaginatedTable";

export type ReportData = {
  identifier: string;
  category: string;
  priority: string;
  triggerDate: string;
  trigger: string;
  timeInStatus: string;
};

export type CriticalItemsData = {
  identifier: string;
  type: string;
  spentInStatus: string;
  unit: string;
  category: string;
  trigger: string;
};

export interface GenericReport {
  id: string;
  name: string;
  dateFrom: string;
  dateTo: string;
  type: ReportType;
  category: ReportCategory;
  locationScope: ReportLocationScope;
  currency?: string;
  createdAt: string;
  updatedAt: string;
  organizationId: string;
  locationId: string;
  generatedByUserId: string;
  location?: NamedEntity;
  departments?: NamedEntity[];
  teams?: NamedEntity[];
  generatedBy: Partial<User>;
  distributedTo: Array<Partial<Distribution>>;
  categories?: string[];
  priorities?: string[];
  summaryByFactor: ChartData[];
  priorityChart: ChartData[];
  timeByFactor: ChartData[];
  timeByPriority: ChartData[];
  itemCount: ChartData[];
  persistingItems: any[];
  persistingColumns: Column<any>[];
  history: any[];
  historyColumns: Column<any>[];
}

export interface NamedEntity {
  id: string;
  name: string;
  description?: string;
}

export enum ReportType {
  GENERIC = "GENERIC",
}

export enum ReportCategory {
  ON_DEMAND = "ON_DEMAND",
}

export enum ReportLocationScope {
  ORGANIZATION = "ORGANIZATION",
  DEPARTMENT = "DEPARTMENT",
  TEAM = "TEAM",
  UNIT = "UNIT",
  COMPONENT = "COMPONENT",
  ITEM = "ITEM",
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface Distribution {
  id: string;
  email: string;
  userType: string;
  userId?: string;
}

export interface ChartData {
  [key: string]: any;
}

export interface TableColumn {
  key: string;
  label: string;
  [key: string]: any;
}
