import React from "react";
import { Button } from "@/shared/ui/Button";

interface PaginacionProps {
	paginaActual: number;
	totalPaginas: number;
	onCambiarPagina: (nuevaPagina: number) => void;
}

export const Paginacion: React.FC<PaginacionProps> = ({
	paginaActual,
	totalPaginas,
	onCambiarPagina,
}) => {
	if (totalPaginas <= 1) return null;

	return (
		<div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
			<span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
				Pagina {paginaActual} de {totalPaginas}
			</span>
			<div className="flex space-x-2">
				<Button
					variant="outline"
					size="sm"
					disabled={paginaActual <= 1}
					onClick={() => onCambiarPagina(paginaActual - 1)}
				>
					Anterior
				</Button>
				<Button
					variant="outline"
					size="sm"
					disabled={paginaActual >= totalPaginas}
					onClick={() => onCambiarPagina(paginaActual + 1)}
				>
					Siguiente
				</Button>
			</div>
		</div>
	);
};
