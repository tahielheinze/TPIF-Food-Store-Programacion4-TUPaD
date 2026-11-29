import { useMutation, useQueryClient } from "@tanstack/react-query";
import { loginApi, registerApi } from "../api/auth.api";
import { LoginInput, UserCreateInput } from "../types/auth.types";
import { useAuthStore } from "@/features/store/authStore";
import { useNotificationStore } from "@/shared/store/notificationStore";
import { handleApiError } from "@/shared/api/handleApiError";

export const useAuthActions = () => {
	const queryClient = useQueryClient();
	const setUsuario = useAuthStore((state) => state.setUsuario);
	const showNotification = useNotificationStore(
		(state) => state.showNotification,
	);

	const loginMutation = useMutation({
		mutationFn: (data: LoginInput) => loginApi(data),
		onSuccess: (user) => {
			setUsuario(user);
			queryClient.invalidateQueries();
			showNotification("Sesion iniciada correctamente", "success");
		},
		onError: (error) => handleApiError(error),
	});

	const registerMutation = useMutation({
		mutationFn: (data: UserCreateInput) => registerApi(data),
		onSuccess: () => {
			showNotification(
				"Registro exitoso. Ahora puedes iniciar sesion",
				"success",
			);
		},
		onError: (error) => handleApiError(error),
	});

	return {
		login: loginMutation.mutateAsync,
		isLoggingIn: loginMutation.isPending,
		register: registerMutation.mutateAsync,
		isRegistering: registerMutation.isPending,
	};
};
