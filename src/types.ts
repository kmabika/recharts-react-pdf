export type ReportType = "GENERIC";
type ReportCategory = "ON_DEMAND" | "SCHEDULED";
type ReportLocationScope =
  | "ORGANIZATION"
  | "DEPARTMENT"
  | "TEAM"
  | "UNIT"
  | "COMPONENT"
  | "ITEM";

export interface IItemCount {
  countType: string;
  count: IItemCountWithTimeSpent[];
}

interface IItemCountWithTimeSpent {
  timePeriod: string;
  count: number;
}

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
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

export interface Location {
  id: string;
  name: string;
  address?: string;
  Organization?: { id: string; name: string; logo?: string };
}

export interface Unit {
  id: string;
  name: string;
  description?: string;
}

export interface Item {
  id: string;
  identifier: string;
  type: string;
  priority: string;
}
