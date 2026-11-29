import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
	getCategoriasApi,
	crearCategoriaApi,
	actualizarCategoriaApi,
	desactivarCategoriaApi,
} from "../api/categorias.api";
import { CategoriaInput } from "../types/categoria.types";
import { useNotificationStore } from "@/shared/store/notificationStore";
import { handleApiError } from "@/shared/api/handleApiError";

export const useCategorias = () => {
	const queryClient = useQueryClient();
	const showNotification = useNotificationStore(
		(state) => state.showNotification,
	);

	const query = useQuery({
		queryKey: ["categorias"],
		queryFn: getCategoriasApi,
	});

	const crearMutation = useMutation({
		mutationFn: (data: CategoriaInput) => crearCategoriaApi(data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["categorias"] });
			showNotification("Categoria creada correctamente", "success");
		},
		onError: (error) => handleApiError(error),
	});

	const actualizarMutation = useMutation({
		mutationFn: ({ id, data }: { id: number; data: CategoriaInput }) =>
			actualizarCategoriaApi(id, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["categorias"] });
			showNotification("Categoria actualizada correctamente", "success");
		},
		onError: (error) => handleApiError(error),
	});

	const desactivarMutation = useMutation({
		mutationFn: (id: number) => desactivarCategoriaApi(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["categorias"] });
			showNotification("Categoria desactivada correctamente", "success");
		},
		onError: (error) => handleApiError(error),
	});

	return {
		categorias: query.data || [],
		isLoading: query.isLoading,
		isError: query.isError,
		crearCategoria: crearMutation.mutateAsync,
		actualizarCategoria: actualizarMutation.mutateAsync,
		desactivarCategoria: desactivarMutation.mutateAsync,
	};
};
