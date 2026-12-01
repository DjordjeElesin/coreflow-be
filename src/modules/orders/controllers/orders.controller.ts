import { Request, Response } from "express";
import * as ordersService from "../services";
import { TOrderFilters } from "../validation/orders.validation";
import { validateIdParam } from "@/utils/validationUtils";
import { sendResponse } from "@/utils/sendResponse";
import { HttpStatusCode } from "@/types";
import { buildOrderDetailsDTO, buildOrderDTO } from "../DTOs";

export const getOrders = async (req: Request, res: Response) => {
  const filters = req.validQuery as TOrderFilters;
  const { items, total } = await ordersService.find(filters);

  sendResponse({
    res,
    statusCode: HttpStatusCode.OK,
    data: items.map(buildOrderDTO),
    extras: { total, page: filters.page, pageSize: filters.pageSize },
  });
};

export const getOrderById = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  const order = await ordersService.findById(id);

  sendResponse({
    res,
    statusCode: HttpStatusCode.OK,
    data: buildOrderDetailsDTO(order),
  });
};

export const createOrder = async (req: Request, res: Response) => {
  const order = await ordersService.create(req.body);

  sendResponse({
    res,
    statusCode: HttpStatusCode.CREATED,
    data: buildOrderDetailsDTO(order),
  });
};

export const deleteOrder = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  await ordersService.deleteOrder(id);

  sendResponse({
    res,
    statusCode: HttpStatusCode.NO_CONTENT,
  });
};

export const confirmOrder = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  const order = await ordersService.confirmOrder(id);

  sendResponse({
    res,
    statusCode: HttpStatusCode.OK,
    data: buildOrderDetailsDTO(order),
  });
};

export const cancelOrder = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  const order = await ordersService.cancelOrder(id);

  sendResponse({
    res,
    statusCode: HttpStatusCode.OK,
    data: buildOrderDetailsDTO(order),
  });
};

export const shipOrder = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  const order = await ordersService.shipOrder(id);

  sendResponse({
    res,
    statusCode: HttpStatusCode.OK,
    data: buildOrderDetailsDTO(order),
  });
};

export const deliverOrder = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  const order = await ordersService.deliveredOrder(id);

  sendResponse({
    res,
    statusCode: HttpStatusCode.OK,
    data: buildOrderDetailsDTO(order),
  });
};
