import React from "react";
import { Link } from "react-router-dom";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";

export const UnauthorizedPage: React.FC = () => {
	return (
		<div className="max-w-md mx-auto my-16 text-center">
			<Card>
				<h2 className="text-3xl font-bold text-rose-600 mb-2">403</h2>
				<h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">
					Acceso Denegado
				</h3>
				<p className="text-xs text-slate-600 dark:text-slate-400 mb-6">
					No posee los permisos necesarios para acceder a este recurso.
				</p>
				<Link to="/catalogo">
					<Button variant="primary">Volver al Catalogo</Button>
				</Link>
			</Card>
		</div>
	);
};
