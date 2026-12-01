import { Request, Response } from "express";
import * as customersService from "../services";
import { sendResponse } from "@/utils/sendResponse";
import { HttpStatusCode } from "@/types";
import { validateIdParam } from "@/utils/validationUtils";
import { TCustomerFilters } from "../validation";

export const getCustomers = async (req: Request, res: Response) => {
  const filters = req.validQuery as TCustomerFilters;
  const { items, total } = await customersService.find(filters);

  sendResponse({
    res,
    statusCode: HttpStatusCode.OK,
    data: items,
    extras: { total, page: filters.page, pageSize: filters.pageSize },
  });
};

export const getCustomer = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  const customer = await customersService.findById(id);

  sendResponse({ res, statusCode: HttpStatusCode.OK, data: customer });
};

export const getCustomerOrders = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  const customerOrders = await customersService.findCustomerOrders(id);

  sendResponse({ res, statusCode: HttpStatusCode.OK, data: customerOrders });
};

export const createCustomer = async (req: Request, res: Response) => {
  const customer = await customersService.create(req.body);
  sendResponse({ res, statusCode: HttpStatusCode.CREATED, data: customer });
};

export const updateCustomer = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  const customer = await customersService.update(id, req.body);

  sendResponse({ res, statusCode: HttpStatusCode.OK, data: customer });
};

export const deleteCustomer = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  await customersService.deleteCustomer(id);
  sendResponse({ res, statusCode: HttpStatusCode.NO_CONTENT });
};
