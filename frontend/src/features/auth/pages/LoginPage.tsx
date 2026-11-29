import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { LoginForm } from "../components/LoginForm";
import { useAuthActions } from "../hooks/useAuthActions";
import { Card } from "@/shared/ui/Card";

export const LoginPage: React.FC = () => {
	const { login, isLoggingIn } = useAuthActions();
	const navigate = useNavigate();

	const handleLogin = async (username: string, password: string) => {
		try {
			await login({ username, password });
			navigate("/catalogo");
		} catch {
			// El error es manejado por la notificacion del hook
		}
	};

	return (
		<div className="max-w-md mx-auto my-12">
			<Card>
				<div className="text-center mb-6">
					<h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
						Iniciar Sesion
					</h2>
					<p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
						Ingrese sus credenciales para acceder a Food Store
					</p>
				</div>
				<LoginForm onSubmit={handleLogin} isLoading={isLoggingIn} />
				<div className="text-center mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
					<p className="text-xs text-slate-600 dark:text-slate-400">
						No posee una cuenta?{" "}
						<Link
							to="/register"
							className="font-semibold text-emerald-600 hover:underline"
						>
							Registrarse
						</Link>
					</p>
				</div>
			</Card>
		</div>
	);
};
