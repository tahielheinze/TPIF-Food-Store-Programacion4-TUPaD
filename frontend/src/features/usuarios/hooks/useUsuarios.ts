import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
	getUsuariosApi,
	activarUsuarioApi,
	desactivarUsuarioApi,
} from "../api/usuarios.api";
import { useNotificationStore } from "@/shared/store/notificationStore";
import { handleApiError } from "@/shared/api/handleApiError";

export const useUsuarios = () => {
	const queryClient = useQueryClient();
	const { showNotification } = useNotificationStore();

	const query = useQuery({
		queryKey: ["admin", "usuarios"],
		queryFn: getUsuariosApi,
	});

	const activarMutation = useMutation({
		mutationFn: activarUsuarioApi,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["admin", "usuarios"] });
			showNotification("Usuario activado exitosamente", "success");
		},
		onError: (err) => showNotification(handleApiError(err), "error"),
	});

	const desactivarMutation = useMutation({
		mutationFn: desactivarUsuarioApi,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["admin", "usuarios"] });
			showNotification("Usuario desactivado exitosamente", "success");
		},
		onError: (err) => showNotification(handleApiError(err), "error"),
	});

	return {
		usuarios: query.data || [],
		isLoading: query.isLoading,
		activarUsuario: activarMutation.mutateAsync,
		desactivarUsuario: desactivarMutation.mutateAsync,
	};
};
