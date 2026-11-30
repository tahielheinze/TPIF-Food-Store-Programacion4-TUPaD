import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "@/features/store/authStore";

interface ProtectedRouteProps {
	requiredRole?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
	requiredRole,
}) => {
	const { usuario, cargando } = useAuthStore();

	if (cargando) {
		return (
			<div className="flex justify-center items-center h-64">
				<p className="text-slate-500 font-medium">
					Verificando autorizacion...
				</p>
			</div>
		);
	}

	// Sin sesion iniciada -> redirige al login
	if (!usuario) {
		return <Navigate to="/login" replace />;
	}

	// Normalizacion del rol (soporta tanto 'role' como 'rol')
	const userRole =
		usuario.role || (usuario as unknown as { rol?: string }).rol || "";

	// Si se exige rol administrativo y el usuario no lo posee -> redirige a 403
	if (requiredRole && userRole.toLowerCase() !== requiredRole.toLowerCase()) {
		return <Navigate to="/unauthorized" replace />;
	}

	return <Outlet />;
};
