import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
	getProductosApi,
	crearProductoApi,
	actualizarProductoApi,
	desactivarProductoApi,
} from "../api/productos.api";
import { ProductoInput } from "../types/producto.types";
import { useNotificationStore } from "@/shared/store/notificationStore";
import { handleApiError } from "@/shared/api/handleApiError";

export const useProductos = (params?: {
	search?: string;
	categoria_id?: number;
	page?: number;
	limit?: number;
}) => {
	const queryClient = useQueryClient();
	const showNotification = useNotificationStore(
		(state) => state.showNotification,
	);

	const query = useQuery({
		queryKey: ["productos", params],
		queryFn: () => getProductosApi(params),
	});

	const crearMutation = useMutation({
		mutationFn: (data: ProductoInput) => crearProductoApi(data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["productos"] });
			showNotification("Producto creado correctamente", "success");
		},
		onError: (error) => handleApiError(error),
	});

	const actualizarMutation = useMutation({
		mutationFn: ({ id, data }: { id: number; data: ProductoInput }) =>
			actualizarProductoApi(id, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["productos"] });
			showNotification("Producto actualizado correctamente", "success");
		},
		onError: (error) => handleApiError(error),
	});

	const desactivarMutation = useMutation({
		mutationFn: (id: number) => desactivarProductoApi(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["productos"] });
			showNotification("Producto desactivado correctamente", "success");
		},
		onError: (error) => handleApiError(error),
	});

	return {
		data: query.data,
		isLoading: query.isLoading,
		isError: query.isError,
		crearProducto: crearMutation.mutateAsync,
		actualizarProducto: actualizarMutation.mutateAsync,
		desactivarProducto: desactivarMutation.mutateAsync,
	};
};
