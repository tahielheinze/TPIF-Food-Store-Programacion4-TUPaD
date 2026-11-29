import { axiosInstance } from "@/shared/api/axiosInstance";
import {
	Producto,
	ProductoInput,
	ProductosPaginadosResponse,
} from "../types/producto.types";

export interface GetProductosParams {
	search?: string;
	categoria_id?: number;
	page?: number;
	limit?: number;
}

export const getProductosApi = async (
	params?: GetProductosParams,
): Promise<ProductosPaginadosResponse> => {
	const response = await axiosInstance.get<ProductosPaginadosResponse>(
		"/productos",
		{
			params,
		},
	);
	return response.data;
};

export const crearProductoApi = async (
	data: ProductoInput,
): Promise<Producto> => {
	const response = await axiosInstance.post<Producto>("/productos", data);
	return response.data;
};

export const actualizarProductoApi = async (
	id: number,
	data: ProductoInput,
): Promise<Producto> => {
	const response = await axiosInstance.put<Producto>(`/productos/${id}`, data);
	return response.data;
};

export const desactivarProductoApi = async (id: number): Promise<void> => {
	await axiosInstance.delete(`/productos/${id}`);
};
