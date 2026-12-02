import { ContractType, LeaveRequestType } from "@/config/generated/enums";
import { DEFAULT_PAGE_SIZE } from "@/constants";
import { ESortOrder } from "@/types";
import Joi from "joi";
import {
  TCreateUserPayload,
  TUserFilters,
  userFields,
  userFiltersSchema,
} from "../../users/validation/users.validation";

export type TCreateEmployeePayload = TCreateUserPayload & {
  hireDate?: Date;
  contractType: ContractType;
  leaveBalance?: number;
  salary: number;
  departmentId: number;
  positionId: number;
};

export type TEmployeeFilters = TUserFilters & {
  page: number;
  pageSize: number;
  departmentId?: number;
  positionId?: number;
  contractType?: ContractType;
  sortBy: "salary" | "hireDate" | "name" | "department" | "position";
  sortOrder: ESortOrder;
};

export const employeeFiltersSchema = userFiltersSchema.concat(
  Joi.object<TEmployeeFilters>({
    page: Joi.number().optional().default(0),
    pageSize: Joi.number().optional().default(DEFAULT_PAGE_SIZE),
    departmentId: Joi.number().optional(),
    positionId: Joi.number().optional(),
    contractType: Joi.string()
      .valid(...Object.values(ContractType))
      .optional(),
    sortBy: Joi.string()
      .valid("salary", "hireDate", "name", "department", "position")
      .optional()
      .default("hireDate"),
    sortOrder: Joi.string()
      .valid(...Object.values(ESortOrder))
      .optional()
      .default(ESortOrder.ASC),
  }),
);

export const createEmployeeSchema = Joi.object<TCreateEmployeePayload>({
  ...userFields,
  hireDate: Joi.date().iso().optional(),
  contractType: Joi.string()
    .valid(...Object.values(ContractType))
    .required(),
  leaveBalance: Joi.number().min(0).optional(),
  salary: Joi.number().min(0).required(),
  departmentId: Joi.number().required(),
  positionId: Joi.number().required(),
});

export const updateEmployeeSchema = Joi.object({
  hireDate: Joi.date().iso().optional(),
  contractType: Joi.string()
    .valid(...Object.values(ContractType))
    .optional(),
  leaveBalance: Joi.number().min(0).optional(),
  salary: Joi.number().min(0).optional(),
  departmentId: Joi.number().optional(),
  positionId: Joi.number().optional(),
});
