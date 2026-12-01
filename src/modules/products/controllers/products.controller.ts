import { Request, Response } from "express";
import * as productsService from "../services";
import { sendResponse } from "@/utils/sendResponse";
import { HttpStatusCode } from "@/types";
import { validateIdParam } from "@/utils/validationUtils";
import { TProductFilters } from "../validation";

export const getProducts = async (req: Request, res: Response) => {
  const filters = req.validQuery as TProductFilters;
  const { items, total } = await productsService.find(filters);

  sendResponse({
    res,
    statusCode: HttpStatusCode.OK,
    data: items,
    extras: { total, page: filters.page, pageSize: filters.pageSize },
  });
};

export const getProductById = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  const product = await productsService.findById(id);

  sendResponse({ res, statusCode: HttpStatusCode.OK, data: product });
};

export const createProduct = async (req: Request, res: Response) => {
  const product = await productsService.create(req.body);

  sendResponse({
    res,
    statusCode: HttpStatusCode.CREATED,
    data: product,
  });
};

export const updateProduct = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  const updated = await productsService.update(id, req.body);

  sendResponse({ res, statusCode: HttpStatusCode.OK, data: updated });
};

export const deleteProduct = async (req: Request, res: Response) => {
  const id = validateIdParam(req.params.id);
  await productsService.deleteProduct(id);

  sendResponse({
    res,
    statusCode: HttpStatusCode.NO_CONTENT,
    message: "Product deleted successfully.",
  });
};

export const getCategories = async (req: Request, res: Response) => {
  const categories = await productsService.getCategories();
  sendResponse({ res, statusCode: HttpStatusCode.OK, data: categories });
};
