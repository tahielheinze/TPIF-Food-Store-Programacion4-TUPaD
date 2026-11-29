import React from "react";

interface BadgeEstadoProps {
	estado: string;
}

export const BadgeEstado: React.FC<BadgeEstadoProps> = ({ estado }) => {
	const estilos: Record<string, string> = {
		PENDIENTE:
			"bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
		EN_PREPARACION:
			"bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
		ENTREGADO:
			"bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
		CANCELADO:
			"bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",
	};

	return (
		<span
			className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
				estilos[estado] || "bg-slate-100 text-slate-800"
			}`}
		>
			{estado}
		</span>
	);
};
