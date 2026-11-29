import React, { useEffect } from "react";
import { AppRouter } from "./features/routes/AppRouter";
import { getMeApi } from "./features/auth/api/auth.api";
import { useAuthStore } from "./features/store/authStore";

export const App: React.FC = () => {
	const setUsuario = useAuthStore((state) => state.setUsuario);

	useEffect(() => {
		// Restaura la sesion en Zustand leyendo la cookie HttpOnly al recargar (F5)
		getMeApi()
			.then((user) => setUsuario(user))
			.catch(() => setUsuario(null));
	}, [setUsuario]);

	return <AppRouter />;
};

export default App;
