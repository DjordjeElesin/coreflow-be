import { Prisma } from "@/config/generated/client";
import { TCustomerFilters } from "../validation";

export const buildCustomersWhereClause = (
  filters: TCustomerFilters,
): Prisma.CustomerWhereInput => {
  const { name, company, email, status, type } = filters;

  return {
    status,
    type,
    ...(name
      ? {
          OR: [
            { firstName: { contains: name, mode: "insensitive" } },
            { lastName: { contains: name, mode: "insensitive" } },
          ],
        }
      : {}),
    email: email ? { contains: email, mode: "insensitive" } : undefined,
    company: company ? { contains: company, mode: "insensitive" } : undefined,
  };
};

export const buildCustomersOrderByClause = (
  filters: TCustomerFilters,
): Prisma.CustomerOrderByWithRelationInput => {
  const { sortBy, sortOrder } = filters;
  if (sortBy === "name") return { firstName: sortOrder, lastName: sortOrder };
  return { [sortBy]: sortOrder };
};
