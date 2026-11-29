import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
	crearPedidoApi,
	getPedidosApi,
	getResumenApi,
	cambiarEstadoPedidoApi,
	cancelarPedidoClienteApi,
} from "../api/pedidos.api";
import { PedidoCreateInput } from "../types/pedido.types";
import { useNotificationStore } from "@/shared/store/notificationStore";
import { handleApiError } from "@/shared/api/handleApiError";

export const usePedidos = (skip = 0, limit = 20, estado?: string) => {
	return useQuery({
		queryKey: ["pedidos", skip, limit, estado],
		queryFn: () => getPedidosApi(skip, limit, estado),
	});
};

export const useCrearPedido = () => {
	const queryClient = useQueryClient();
	const { showNotification } = useNotificationStore();

	return useMutation({
		mutationFn: (data: PedidoCreateInput) => crearPedidoApi(data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["pedidos"] });
			showNotification("Pedido realizado con exito", "success");
		},
		onError: (err) => showNotification(handleApiError(err), "error"),
	});
};

export const useCambiarEstadoPedido = () => {
	const queryClient = useQueryClient();
	const { showNotification } = useNotificationStore();

	return useMutation({
		mutationFn: ({ id, estado }: { id: number; estado: string }) =>
			cambiarEstadoPedidoApi(id, estado),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["pedidos"] });
			queryClient.invalidateQueries({ queryKey: ["pedidos", "resumen"] });
			showNotification("Estado de pedido actualizado", "success");
		},
		onError: (err) => showNotification(handleApiError(err), "error"),
	});
};

export const useCancelarPedido = () => {
	const queryClient = useQueryClient();
	const { showNotification } = useNotificationStore();

	return useMutation({
		mutationFn: (id: number) => cancelarPedidoClienteApi(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["pedidos"] });
			showNotification("Pedido cancelado correctamente", "success");
		},
		onError: (err) => showNotification(handleApiError(err), "error"),
	});
};

export const useResumenPedidos = () => {
	return useQuery({
		queryKey: ["pedidos", "resumen"],
		queryFn: getResumenApi,
	});
};
