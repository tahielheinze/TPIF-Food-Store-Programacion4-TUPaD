import React from "react";

interface EstadoVacioProps {
	titulo?: string;
	mensaje?: string;
	children?: React.ReactNode;
}

export const EstadoVacio: React.FC<EstadoVacioProps> = ({
	titulo = "No hay datos disponibles",
	mensaje = "No se encontraron elementos para mostrar en este momento.",
	children,
}) => {
	return (
		<div className="flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 my-4">
			<h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-1">
				{titulo}
			</h3>
			<p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-4">
				{mensaje}
			</p>
			{children}
		</div>
	);
};
