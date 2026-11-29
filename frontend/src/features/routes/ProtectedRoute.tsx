import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/features/store/authStore";

interface ProtectedRouteProps {
	allowedRoles?: string[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
	allowedRoles,
}) => {
	const { usuario, cargando } = useAuthStore();

	if (cargando) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-[#f7f7f2] dark:bg-slate-900">
				<div className="text-center">
					<div className="w-12 h-12 border-4 border-slate-900 dark:border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
					<p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
						Verificando sesion...
					</p>
				</div>
			</div>
		);
	}

	if (!usuario) {
		return <Navigate to="/login" replace />;
	}

	if (allowedRoles && !allowedRoles.includes(usuario.role)) {
		return <Navigate to="/unauthorized" replace />;
	}

	return <Outlet />;
};
