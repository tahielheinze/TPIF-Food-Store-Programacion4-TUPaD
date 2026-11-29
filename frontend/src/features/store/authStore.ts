import { create } from "zustand";
import { persist } from "zustand/middleware";
import { axiosInstance } from "@/shared/api/axiosInstance";
import { UserPublic } from "@/features/auth/types/auth.types";

interface AuthState {
	usuario: UserPublic | null;
	cargando: boolean;
	setUsuario: (user: UserPublic | null) => void;
	checkSession: () => Promise<void>;
	logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
	persist(
		(set) => ({
			usuario: null,
			cargando: true,

			setUsuario: (usuario) => set({ usuario, cargando: false }),

			checkSession: async () => {
				try {
					set({ cargando: true });
					const res = await axiosInstance.get<UserPublic>("/auth/me");
					set({ usuario: res.data, cargando: false });
				} catch {
					set({ usuario: null, cargando: false });
				}
			},

			logout: async () => {
				try {
					await axiosInstance.post("/auth/logout");
				} catch {
					// Ignorar errores en la peticion de cierre de sesion
				} finally {
					set({ usuario: null, cargando: false });
				}
			},
		}),
		{
			name: "auth-storage",
			partialize: (state) => ({ usuario: state.usuario }),
		},
	),
);
