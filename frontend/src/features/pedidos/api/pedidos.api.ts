import { axiosInstance } from "@/shared/api/axiosInstance";
import {
	PedidoCreateInput,
	PedidoRead,
	PedidosPaginados,
	ResumenPedidos,
} from "../types/pedido.types";

export const crearPedidoApi = async (
	data: PedidoCreateInput,
): Promise<PedidoRead> => {
	const response = await axiosInstance.post<PedidoRead>("/pedidos", data);
	return response.data;
};

export const getPedidosApi = async (
	skip = 0,
	limit = 20,
	estado?: string,
): Promise<PedidosPaginados> => {
	const params: Record<string, unknown> = { skip, limit };
	if (estado) params.estado = estado;
	const response = await axiosInstance.get<PedidosPaginados>("/pedidos", {
		params,
	});
	return response.data;
};

export const getResumenApi = async (): Promise<ResumenPedidos> => {
	const response = await axiosInstance.get<ResumenPedidos>("/pedidos/resumen");
	return response.data;
};

export const cambiarEstadoPedidoApi = async (
	id: number,
	estado: string,
): Promise<PedidoRead> => {
	const response = await axiosInstance.patch<PedidoRead>(
		`/pedidos/${id}/estado`,
		{
			estado,
		},
	);
	return response.data;
};

export const cancelarPedidoClienteApi = async (
	id: number,
): Promise<PedidoRead> => {
	const response = await axiosInstance.patch<PedidoRead>(
		`/pedidos/${id}/cancelar`,
	);
	return response.data;
};
