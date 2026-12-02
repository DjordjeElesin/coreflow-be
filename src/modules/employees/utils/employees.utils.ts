import { Prisma } from "@/config/generated/client";
import { buildUserWhereClause } from "@/modules/users/utils";
import { differenceInBusinessDays } from "date-fns";
import { TEmployeeFilters } from "../validation";

export const buildEmployeeWhereClause = (filters: TEmployeeFilters) => {
  const userWhere = buildUserWhereClause(filters);
  const { departmentId, positionId, contractType } = filters;

  return {
    user: userWhere,
    departmentId,
    positionId,
    contractType,
  };
};

export const buildEmployeeOrderByClause = (
  filters: TEmployeeFilters,
): Prisma.EmployeeOrderByWithRelationInput => {
  const { sortBy, sortOrder } = filters;
  if (sortBy === "name")
    return { user: { firstName: sortOrder, lastName: sortOrder } };
  if (sortBy === "department") return { department: { name: sortOrder } };
  if (sortBy === "position") return { position: { name: sortOrder } };
  return { [sortBy]: sortOrder };
};

export const getLeaveDurationInDays = (
  startDate: string | Date,
  endDate: string | Date,
) => differenceInBusinessDays(new Date(endDate), new Date(startDate)) + 1;
