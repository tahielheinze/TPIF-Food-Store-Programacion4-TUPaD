import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/shared/ui/Button";

export const UnauthorizedPage: React.FC = () => {
	return (
		<div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
			<div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mb-4 text-2xl font-bold">
				403
			</div>
			<h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
				Acceso No Autorizado
			</h1>
			<p className="text-slate-600 dark:text-slate-400 max-w-md mb-6">
				No tenes los permisos necesarios para acceder al panel de
				administracion. Esta seccion esta reservada exclusivamente para
				administradores.
			</p>
			<Link to="/catalogo">
				<Button variant="primary">Volver al Catalogo</Button>
			</Link>
		</div>
	);
};
